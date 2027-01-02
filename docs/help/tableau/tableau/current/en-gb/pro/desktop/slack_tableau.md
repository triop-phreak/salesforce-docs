---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 72f9a4aab8d67b210ca3fba113cd4618e1e67031ced7275b780fe3667e05547a
title: Use the Tableau App for Slack
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/pro/desktop/slack_tableau.md
canonical_url: https://help.tableau.com/current/pro/desktop/en-gb/slack_tableau.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f7673b7938c3510ba607dbfe0579df7c9340d1be8b90a2db7e62c4ff9ecdf31e
description: Use the Tableau App for Slack to search, share, and receive notifications.
products:
  - Tableau Cloud
  - Tableau Server
---
[Skip to main content](#main-content)

# Receive Notifications, Search and Share Using the Tableau App for Slack

The Tableau App for Slack lets you work and collaborate right where you work in Slack. In Tableau 2023.1 or later, you can search for views and workbooks, and easily access your favourite and recently viewed Tableau content from the Tableau App for Slack. With the Tableau App for Slack, you can also see snapshots of visualisations, with links back to your Tableau site for further exploration. Some features (such as sharing and searching Tableau content from Slack) aren’t yet available in Tableau Server. Currently, Tableau Server users can receive notifications.

In Tableau 2021.3 and later, you can get Tableau notifications in Slack for data-driven alerts, sharing activity and comment mentions. If the notification contains a view or workbook you have access to, the notification will also contain a visual snapshot.

Administrators can connect their Tableau site to a Slack workspace to enable the Tableau App for Slack for their entire organisation. For more information, see "Integrate Tableau with a Slack Workspace" in the [Tableau Cloud](https://help.tableau.com/current/online/en-gb/slack_admin.htm) or [Tableau Server](https://help.tableau.com/current/server/en-gb/slack_admin.htm) help.

After your Tableau admin connects your Tableau site to a Slack workspace:

1. Add the Tableau App for Slack.
2. Select **Connect to Tableau**.
3. Log in to your Tableau site.
4. Authorise the app by choosing **Allow**.

**Note:** For information about privacy, see the [Privacy Policy](https://www.salesforce.com/company/privacy).

## Search, share and access recents and favourites from Slack

From the Tableau App for Slack **Home** tab, you can search for views and workbooks on your Tableau Cloudsite.

After you’ve found the Tableau content you’re looking for, select the name of the Tableau content to open it directly in Tableau or select Share to send the content to an individual or Slack channel. You can also write a custom message to provide context about the Tableau content you’re sharing.

![The Search popover in the Tableau App for Slack showing results for two Tableau workbooks.](/tableau/current/en-gb/pro/desktop/en-gb/Img/slack_search.png)

Choose **Share with Snapshot** to include a preview (Slack link unfurling) of the Tableau content in your message. You can share a snapshot if the Tableau content doesn't contain filters that restrict data access (for example, row-level security). The snapshot is visible to all people you share it with, regardless of their access level.

![A Tableau link that’s been shared in Slack, including the unfurled link with a preview image of the workbook and workbook details.](/tableau/current/en-gb/pro/desktop/en-gb/Img/slack_unfurl.png)

And without leaving Slack, you can access recently viewed Tableau content and your Tableau favourites. From the Tableau App for Slack **Home** tab, you see the five Tableau views or workbooks you visited most recently. You can also access five of your favourite Tableau views or workbooks.

Select the name of the Tableau view or workbook to open it directly in Tableau, or select the more actions menu (...) to share favourite or recently viewed Tableau content.

## Receive Tableau notifications in Slack

#### Comments

Get notified when you're @mentioned in a comment to keep the conversation going. For more information, see [Comment on Views](https://help.tableau.com/current/pro/desktop/en-gb/comment.htm).

![A Slack notification that shows another user mentioned you in a comment in Tableau.](/tableau/current/en-gb/pro/desktop/en-gb/Img/slack_mention.png)

#### Share

See when a teammate sends a Tableau asset your way, including views, workbooks and more. For more information about sharing, see [Share Web Content](https://help.tableau.com/current/pro/desktop/en-gb/shareworkbooks.htm).

![A Slack preview of a Tableau workbook that’s been shared with you](/tableau/current/en-gb/pro/desktop/en-gb/Img/slack_share.png)

#### Data-driven Alerts

You can specify a threshold for your data and be alerted when it's met. For more information, see [Send Data-Driven Alerts from Tableau Cloud or Tableau Server](https://help.tableau.com/current/pro/desktop/en-gb/data_alerts.htm).

![A Slack notification about a Tableau dashboard that has reached a defined threshold ](/tableau/current/en-gb/pro/desktop/en-gb/Img/slack_dda.png)

## Manage Tableau notifications for Slack

Your Tableau site admin can turn on or off all notifications across the site. Tableau admins and Slack workspace admins integrate your Tableau site with Slack, and control whether site users can receive notifications. If it's enabled and your Tableau site administrator allows notifications, all site users can receive notifications in Slack through the Tableau App for Slack. Sometimes notification preferences aren't available because the site has other settings configured that affect notifications.

To control which notifications appear in your Slack workspace, or to turn off Slack notifications, at the top of a page, click your profile image or initials and then select **My Account Settings**.

![The My Account Settings menu in Tableau](/tableau/current/en-gb/pro/desktop/en-gb/Img/useracct_menus_acct.png)

Under Notifications, select or clear the tick boxes under **Slack** for comment mentions, shares and data alerts.

![Slack notification preferences, including comment mentions, share, and data alerts](/tableau/current/en-gb/pro/desktop/en-gb/Img/slack_notifysettings.png)

Select Save Changes.

For more information, see **Change notification settings** in [Manage Your Account Settings](https://help.tableau.com/current/pro/desktop/en-gb/useracct.htm).

## Get trusted answers by connecting Slackbot to the Tableau Model Context Protocol (MCP)

After you have connected the Tableau Model Context Protocol (MCP) and Slackbot, you can ask Slackbot about your data in plain language. Tableau MCP is grounded in your context and data, so you can manage your Tableau site and ask follow-up questions with Slackbot across Slack messages, Slack canvases or any other tools connected to Slackbot via MCP. To learn more about the Tableau MCP, see the [Tableau MCP documentation on GitHub](https://tableau.github.io/tableau-mcp/).

1. [Integrate Tableau with a Slack Workspace](https://help.tableau.com/current/online/en-gb/slack_admin.htm). If Tableau and Slack are already integrated, your Tableau admin might need to [disconnect your Tableau site from Slack](https://help.tableau.com/current/server/en-gb/slack_admin.htm#disconnect-a-tableau-site-from-slack) and reconnect to get the latest updates.
2. [Add the Tableau app for Slack](https://slack.com/help/articles/202035138-Add-apps-to-your-Slack-workspace). You might need a Slack admin for this step.
3. Open Slack and then open a conversation with Slackbot.
4. Click the Apps icon (plug) to confirm the Tableau MCP is connected.
5. Ask Slackbot a question about your data by using conversational language.

After the Tableau MCP is set up, try asking Slackbot a question, for example, ‘Which data sources do you have access to?’ or ‘What insights can you generate from my data from Tableau?’

And you can create skills that specify your company’s specific workflows or best practices for using Tableau. For example, create a Slackbot Skill that generates a weekly report by aggregating insights across views, data sources and Tableau Pulse metrics. For more information, see [How to use Slackbot](https://slack.com/help/articles/202026038-How-to-use-Slackbot).

To [use the Tableau MCP with Slackbot across multiple Tableau sites](https://tableau.github.io/tableau-mcp/docs/configuration/mcp-config/authentication/oauth#hosted-tableau-mcp):

1. Disconnect Slack from your Tableau site.
2. Sign in to another Tableau site in Slack.
3. Reconnect in Slackbot.