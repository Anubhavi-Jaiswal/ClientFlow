# ClientFlow MCP Setup Guide 🤖

Connect ClientFlow to Claude AI using the Model Context Protocol (MCP). Once connected, you can manage projects, milestones, and tasks entirely through natural language.

---

## MCP Server Details

| Property | Value |
|---|---|
| **MCP Server URL** | `https://clientflow-mcp.onrender.com/mcp` |
| **Transport** | Streamable HTTP |
| **Authentication** | None (user email passed as a parameter) |

---

## Authentication Model

ClientFlow's MCP server uses **email-based identification** — no OAuth, no login flow needed. Simply include your `user_email` in each prompt or tool call. The server looks up your account in the database using that email.

> [!IMPORTANT]
> Always include your email (e.g., `demo@clientflow.app`) in your prompts so Claude can pass it to the right account.

---

## Option A: Claude Desktop

### Step 1 — Locate the Config File

| OS | Path |
|---|---|
| **macOS** | `~/Library/Application Support/Claude/claude_desktop_config.json` |
| **Windows** | `%APPDATA%\Claude\claude_desktop_config.json` |
| **Linux** | `~/.config/Claude/claude_desktop_config.json` |

### Step 2 — Edit the Config

Open the file in any text editor and add the `mcpServers` block:

```json
{
  "mcpServers": {
    "clientflow": {
      "url": "https://clientflow-mcp.onrender.com/mcp",
      "transport": "streamable-http"
    }
  }
}
```

If the file already has other MCP servers, add `"clientflow"` alongside them inside the existing `"mcpServers"` object.

### Step 3 — Restart Claude Desktop

Fully quit and reopen Claude Desktop. The ClientFlow tools will appear automatically.

### Step 4 — Approve the Tools

On first use, Claude will display a prompt asking you to approve the MCP tools. Click **Allow** (or **Always Allow** to skip future prompts).

---

## Option B: Claude.ai (Web)

### Steps

1. Open [claude.ai](https://claude.ai/) and sign in
2. Click your profile icon → **Settings**
3. Go to **Integrations** (or **MCP Servers** depending on your plan)
4. Click **Add Integration**
5. Enter the following:
   - **URL**: `https://clientflow-mcp.onrender.com/mcp`
   - **Name**: `ClientFlow`
6. Click **Save**
7. When Claude shows the tool approval dialog, click **Approve** to allow the ClientFlow tools

> [!NOTE]
> MCP integrations on Claude.ai are available on Pro and Team plans.

---

## Available MCP Tools

Once connected, Claude has access to these tools:

| Tool | Description |
|---|---|
| `list_projects` | List all projects for a user |
| `get_project` | Get full details of a project (with milestones and tasks) |
| `create_project` | Create a new project |
| `update_project` | Update project name, status, deadline, etc. |
| `delete_project` | Delete a project |
| `create_milestone` | Add a milestone to a project |
| `update_milestone` | Update milestone title, status, due date |
| `delete_milestone` | Remove a milestone |
| `create_task` | Add a task to a project/milestone |
| `update_task` | Update task status, priority, assignment |
| `delete_task` | Remove a task |

---

## Sample Test Prompts

### 1. List All Projects

```
List my ClientFlow projects for demo@clientflow.app
```

**Expected result:** Claude returns a list of your projects with their status and completion percentage.

---

### 2. Create a Full Project with Milestones

```
Create a project called GreenLeaf Website Launch for client GreenLeaf. 
Add milestones for Design, Development, Testing, and Launch. 
Set the deadline to December 15, 2025. 
User email: demo@clientflow.app
```

**Expected result:**
- A new project "GreenLeaf Website Launch" is created
- Four milestones are added: Design, Development, Testing, Launch
- Deadline set to 2025-12-15
- Claude confirms with the project ID and a summary

---

### 3. Update a Task Status

```
Mark the "Design mockups" task as done in the GreenLeaf Website Launch project.
My email is demo@clientflow.app
```

---

### 4. Get Project Details

```
Show me the full details of the GreenLeaf Website Launch project for demo@clientflow.app, including all milestones and tasks.
```

---

## Expected Behavior

- Claude will call MCP tools in sequence (e.g., create project → create milestone × 4)
- Each tool call shows in Claude's interface under a collapsible "Used ClientFlow" section
- Results are returned as structured data and summarized in Claude's reply
- Changes are immediately reflected in the ClientFlow web app

---

## Troubleshooting

### "MCP server not found" or tools don't appear

- Double-check the URL: `https://clientflow-mcp.onrender.com/mcp`
- Ensure you saved the config file and fully restarted Claude Desktop
- Verify the JSON in `claude_desktop_config.json` is valid (no trailing commas)

### Tools appear but return errors

- The Render free tier sleeps after inactivity — wait 30 seconds and retry
- Confirm you're using the correct email (`demo@clientflow.app` for the demo account)
- Check that the MCP server is deployed and running at the Render dashboard

### "User not found" error

- Make sure your email matches a registered ClientFlow account
- For testing, use `demo@clientflow.app`

### Slow first response

- Render free tier has a cold start of ~30 seconds. Subsequent calls are fast.

### JSON config validation

Use [jsonlint.com](https://jsonlint.com/) to validate your `claude_desktop_config.json` if Claude Desktop fails to load.

---

## Support

If you encounter issues not covered here, check the [ClientFlow README](./README.md) or open an issue on GitHub.
