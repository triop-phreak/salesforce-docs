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

    ![The illustration shows the Add SLA tier window](_images/datagraph-add-sla-tier.png)

4.  In the **\# of Reqs** field, add the number of requests a client can make, for example, `100`.

5.  In the **Time Period** field, specify a timeout before a client request fails, for example,
    `60`.

6.  In the **Time Unit** field, select the unit of time from the drop-down list, for example,
    `Seconds`.

7.  If you want to display the SLA tier with the contract, select **Visible** .

8.  If you want to create additional SLA tiers, click **Add Limit**.

9.  Click **Add**.

## See Also

- [Anypoint DataGraph Overview](../../datagraph/)

- [Reviewing SLA Tiers Concepts on API Manager](defining-sla-tiers)
