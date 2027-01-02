---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 332ea5e25914f212afd9322eee7e79d16a228773693b3a7814204c864ca5cee3
title: Turn Off Package Install Requests
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/appexchange_install_guide/guides/agentexchange-agentforce-turn-off-install-approvers.md
canonical_url: https://developer.salesforce.com/docs/platform/appexchange-install-guide/guide/agentexchange-agentforce-turn-off-install-approvers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ada71726fb1cc02349c8d6dcd54f01fd075781a64d7531d4b56bf83f918347f8
products:
  - AppExchange
---

# Turn Off Package Install Requests

Stop users from sending AgentExchange install requests. Your approver list is kept, so you can turn the feature back on at any time.

## What Happens When You Turn It Off

-   Users can't send new install requests.

-   Requests with the status **Awaiting Decision** or **Install Failed** expire right away and move to Resolved Requests.

-   Apps that are installing keep installing.

-   Requesters and approvers are notified that the requests expired.

-   Your approver list is kept.

-   After you turn the feature back on, users must send new requests.

1.  From Setup, in the Quick Find box, enter *Package Install Requests*, and then select **Package Install Requests**.

2.  Turn off the toggle at the top of the page.

3.  Read the message, and then click **Turn Off**.

If you click **Cancel**, the feature stays on.

**note:** When Package Install Requests is off, Agentforce Builder users who can't install an app don't see the request form. For an app that isn't installed, they see **I'm Interested** instead. For information about sending an install request, see [Install and Update Agent Assets from AgentExchange](https://developer.salesforce.com/docs/platform/appexchange-install-guide/guide/agentexchange-agentforce-install-update-assets.md).

**See Also**

-   [Turn On Package Install Requests](https://developer.salesforce.com/docs/platform/appexchange-install-guide/guide/agentexchange-agentforce-turn-on-install-approvers.md)
