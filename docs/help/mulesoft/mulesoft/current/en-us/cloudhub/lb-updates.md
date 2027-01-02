---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: fa8664fafe1879e17ed1b41ae9719717c13f91f4c019d4f22f4817e732eee743
title: Dedicated Load Balancer Updates
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/cloudhub/lb-updates.md
canonical_url: https://docs.mulesoft.com/cloudhub/lb-updates
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 4ce1b34596ef1f35b41a6db48800ab526255c117cccc959b52a3863be9d7b0cd
description: MuleSoft Documentation Site
products:
  - CloudHub
latest: true
---
---
product: CloudHub
---

# Dedicated Load Balancer Updates

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The CloudHub dedicated load-balancer service provides quarterly updates that include the latest OS
and security patches. If necessary, additional patches provide updates more often. These updates
don’t include feature changes.

Because these updates contain required security patches, you can’t roll back these updates once
applied.

When updates are available, an **Update** button appears on the load balancers page:

![LoadBalancerUpdatePage](/mulesoft/current/en-us/cloudhub/_images/lb-update-page.png)

The **Update** button also appears on the details page for the individual load balancer:

![LoadBalancerUpdateDetails Page](/mulesoft/current/en-us/cloudhub/_images/lb-update-details.png)

## Update the Dedicated Load Balancer

The **Update** button indicates a load balancer requires an update. You can schedule the update to
occur at your convenience. Before updating the Production DLBs, update the Sandbox DLB and run
required tests.

To update a load balancer:

1.  From Anypoint Platform, click **Runtime Manager**.

2.  Click **Load Balancers**.

3.  Click the **Update** button.

4.  At the **Update load balancer** prompt, click **Update**.

    Click the **View release notes** link for details on the update.

    > [!IMPORTANT] When you update a DLB with static IP addresses, the update might require
    > additional static IPs. If you’re prompted to add these new IP addresses to your allowlist, do
    > so before you click **Update**.

The update results in a rolling restart with no downtime. Some in-flight requests might experience a
brief interruption during the restart. No transactions are dropped or lost provided that transaction
times are shorter than 600 seconds or the configured Mule Application Response Timeout, whichever is
smaller.

If you experience a sustained outage after updating, contact MuleSoft Support.

## See Also

- [Static IP Addresses](https://docs.mulesoft.com/cloudhub/cloudhub-dedicated-load-balancer#static-ip-addresses)

- [DLB Monthly Scheduled Update FAQ](https://help.salesforce.com/s/articleView?id=001117562&type=1)
