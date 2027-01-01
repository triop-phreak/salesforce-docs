---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f7f28fe38043a11ca082f888368319433d30c089015b26de89a949870a8e27f
title: Connect Chatter Desktop
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/collab_desktop_connection.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.collab_desktop_connection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dcd1516e0a23dcddd45ef02a6d6bac33e21348f668feadfa28f3d3cb65ad483a
description: Chatter Desktop was retired in June 2018.
products:
  - Experiences
release: "264"
---
# Connect Chatter Desktop

Chatter Desktop was retired in June 2018.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Enterprise</strong>, <strong>Professional</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact Manager</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_important.png)

Important For more information, see [Chatter Desktop Retirement](https://help.salesforce.com/articleView?id=000267581&type=1&language=en_US).

If you have multiple Salesforce or Chatter logins, create a connection for each login. The connection lets Chatter Desktop access the Chatter data that you can access with that login on the web.

1. Click ![Chatter Desktop settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/chatter_desktop_settings.png) the Chatter Desktop settings icon and select **Settings**.
2. In the Connections section, enter a name for the connection and the URL from which you log in.
    
    The URL must begin with https:// and end with salesforce.com or chatter.com. For example, if your organization has a European division that you log into from https://emea.salesforce.com, enter that URL and name the connection Europe.
    
    By default, Chatter Desktop connects to your main instance of Salesforce (Production) or your Lightning Platform sandbox.
3. To authorize Chatter Desktop to connect using the login, click **Authorize** and follow the on-screen instructions.

Use the radio buttons on the Settings screen to specify a default connection. To quickly switch connections while using Chatter Desktop, click ![Chatter Desktop settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/collaboration/images/chatter_desktop_settings.png), select **Switch Connection**, and choose the connection.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-collaboration-264-0-0-production-enus/745c64a8-43a1-47d2-b676-84e0789621e8/images/icon_note.png)

Note You can create multiple connections, but Chatter Desktop can log in to only one connection at a time. You can’t use Chatter Desktop to display data from multiple connections simultaneously.

#### See Also

- [Configure Chatter Desktop](https://help.salesforce.com/s/articleView?id=experience.collab_desktop_configuring.htm&release=264.0.0&type=5 "Chatter Desktop was retired in June 2018.")