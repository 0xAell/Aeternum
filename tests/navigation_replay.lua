-- Independent reference for tools/jillclimb/replay.mjs. Read numeric fixtures
-- in world yards on stdin. No character files or connected client are used.
package.path = "tests/?.lua;" .. package.path
local Wow = require("wow")
local state = {playerMap=1429, playerX=.5, playerY=.5, rotate=true}
local env, addon = Wow.new(state), {}
setfenv(assert(loadfile("Data.lua")), env)("Aeternum", addon)
setfenv(assert(loadfile("Core.lua")), env)("Aeternum", addon)
setfenv(assert(loadfile("Navigation.lua")), env)("Aeternum", addon)
local nav = addon.Navigation

local function landmark(east, north)
    return {mapID=1429, x=.5 + east / 3000, y=.5 - north / 2000}
end

local function position(icon)
    local p = icon.points[1]
    return ("[%.6f,%.6f]"):format(p[4], p[5])
end

for fixture in io.lines() do
    local data = {}
    for value in fixture:gmatch("%-?%d+") do data[#data + 1] = tonumber(value) end
    assert(#data == 12)
    local goal = landmark(data[11], data[12])
    goal.waypoints = {}
    for i = 3, 9, 2 do
        table.insert(goal.waypoints, landmark(data[i], data[i + 1]))
    end
    state.facing = math.rad(data[1])
    env.Minimap:SetSize(data[2] + 40, data[2])
    assert(nav:Start("Quay", goal) and nav.step == 1)
    local overlay = nav.overlay
    local arrow = overlay.arrow:IsShown()
    local status = nav:GetStatus():match("Then (%a+)") or "none"
    local dots = {}
    for i, dot in ipairs(overlay.dots) do
        dots[i] = dot:IsShown() and position(dot) or "null"
    end
    print(('["%s",%s,%s,[%s]]'):format(status, tostring(arrow),
        position(arrow and overlay.arrow or overlay.marker), table.concat(dots, ",")))
end
assert(#Wow.addonMapWrites() == 0, "unexpected Blizzard map write")
