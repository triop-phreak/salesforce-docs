---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f9e99777f58c36a55cefa36ffc5d71bbc08af57ecfe6d0a6f23aa26bd6a5cf6b
title: Remove Approvers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/appexchange_install_guide/guides/agentexchange-agentforce-remove-install-approvers.md
canonical_url: https://developer.salesforce.com/docs/platform/appexchange-install-guide/guide/agentexchange-agentforce-remove-install-approvers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 10102bd711abdf967e48bb1d384af87caf128d6ee0279ce035f92cac3d28510f
products:
  - AppExchange
---

# Remove Approvers

Remove users from the approver list when they no longer need to review and resolve AgentExchange install requests.

1.  From Setup, in the Quick Find box, enter *Package Install Requests*, and then select **Package Install Requests**.

2.  Click the **Manage Approvers** tab.

3.  To remove one approver, click ⋮ in the approver's row, and then select **Remove approver**. To remove several approvers, select them, and then click the trash icon.

4.  Click **Remove Approver** (or **Remove Approvers** if you selected several).

Removed users stop receiving email and in-app notifications for app install requests.

**note:** If you try to remove every approver, you see "At least one approver is required." Keep at least one approver, or turn off Package Install Requests.

**See Also**

-   [Add and View Approvers](https://developer.salesforce.com/docs/platform/appexchange-install-guide/guide/agentexchange-agentforce-add-install-approvers.md)

-   [Turn Off Package Install Requests](https://developer.salesforce.com/docs/platform/appexchange-install-guide/guide/agentexchange-agentforce-turn-off-install-approvers.md)
