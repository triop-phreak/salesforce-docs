---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 48e403d6362f30e4ac58cc54e53165b5da3b64395e3ffe6acd4a73d18a2af1cd
title: Add SLA Tiers to API Groups
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/api-manager/latest/api-groups-add-sla-tiers.md
canonical_url: https://docs.mulesoft.com/api-manager/latest/api-groups-add-sla-tiers
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f8a3ac9c0c9208250e700786155932a8cc9adcc1b28ca19e4950304b19652aae
description: MuleSoft Documentation Site
products:
  - API Manager
release: 2.x
latest: true
---
---
product: API Manager
version: 2.x
is-latest-version: true
---

# Add SLA Tiers to API Groups

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You can add multiple SLA tiers to an API Group instance.

To add an SLA tier:

1.  Navigate to **Anypoint Platform** > **API Manager**.

2.  Click **API Groups**.

3.  Expand the **API Group** list and click the API Group instance to which you want to add the SLA
    tier.

4.  Click **SLA Tiers** and then click **Add SLA tier** on the details page.

5.  Enter a name for the SLA tier, for example `Premium`.

6.  Optionally add a description.

7.  Select either **Manual** or **Automatic** for **Approval** method.

8.  Click **Continue**.

9.  At the top of the SLA tier details page, click the **Default** tab if you want the SLA tier to
    apply to API instances in the API Group instance.

    Otherwise, click **Individual** to apply it to a specific API instance within the API Group
    instance.

    > [!NOTE] You can copy an SLA tier of an API instance when creating an individual limit for that
    > API instance in the API Group instance. You can modify the copied limit, if required:

10. In the **\# of Reqs** field, add the number of request that are allowed, for example, `100`.

11. In the **Time Period** field, specify the amount of time, for example, `60`.

12. In the **Time Unit** field, select the unit of time from the drop-down list, for example,
    `Second`.

13. If you want to display the SLA tier with the contract, select the **Visible** check box.

14. If you want to create additional SLA tiers, click **Add new limit**.

15. Click **Save**.

## See Also

- [Remove SLA Tiers from API Groups](https://docs.mulesoft.com/api-manager/latest/api-groups-remove-sla-tier)

- [Manage Group Instance Contracts](https://docs.mulesoft.com/api-manager/latest/api-groups-manage-api-group-instance-contracts)
