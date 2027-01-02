---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: a52e396c0873bdebfa5da4618c684b20cab722b971ec9a4bf1a2c91322f0bbbc
title: Add SLA Tiers for Anypoint DataGraph
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/api-manager/latest/datagraph-adding-sla-tiers.md
canonical_url: https://docs.mulesoft.com/api-manager/latest/datagraph-adding-sla-tiers
source_site: docs.mulesoft.com
content_type: documentation
content_hash: a7bf024833528698bbb3f36e9f0de6a6b8566546d947d392a0af523c7df3fcae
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

# Add SLA Tiers for Anypoint DataGraph

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Add multiple SLA tiers to an Anypoint DataGraph instance to control user access and limit requests.

To add an SLA tier:

1.  Navigate to **Anypoint Platform** > **API Manager**.

2.  Click **DataGraph Administration** > **SLA Tiers**:

3.  From the DataGraph SLA Tiers page, click **Add SLA tier**:

    ![The illustration shows the Add SLA tier window](/mulesoft/current/en-us/api-manager/latest/_images/datagraph-add-sla-tier.png)

4.  In the **\# of Reqs** field, add the number of requests a client can make, for example, `100`.

5.  In the **Time Period** field, specify a timeout before a client request fails, for example,
    `60`.

6.  In the **Time Unit** field, select the unit of time from the drop-down list, for example,
    `Seconds`.

7.  If you want to display the SLA tier with the contract, select **Visible** .

8.  If you want to create additional SLA tiers, click **Add Limit**.

9.  Click **Add**.

## See Also

- [Anypoint DataGraph Overview](https://docs.mulesoft.com/datagraph/)

- [Reviewing SLA Tiers Concepts on API Manager](https://docs.mulesoft.com/api-manager/latest/defining-sla-tiers)
