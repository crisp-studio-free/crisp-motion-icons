#!/usr/bin/env sh
# Register the Crisp Motion Icons MCP server (free edition — 15 free icons) with Claude Code.
# Adjust the path to where you cloned the repository.
#
#   claude mcp add crisp-motion-icons -- node "$HOME/crisp-motion-icons/mcp/server.mjs"
#
# Pro (all 60 icons, every format, full MCP server) is the US$29 once, lifetime pack:
#   https://buy.polar.sh/polar_cl_m8ya2rNaCjQx3Ea5XBSicPXIcGk4Rm2aCkbKd2TaVHF
#
# Check it:  claude mcp list   ·   /mcp inside Claude Code
claude mcp add crisp-motion-icons -- node "$HOME/crisp-motion-icons/mcp/server.mjs"
