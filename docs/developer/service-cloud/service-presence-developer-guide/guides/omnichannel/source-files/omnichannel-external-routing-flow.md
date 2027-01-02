---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ac33996f41522bb6c198bb3ca7a9941a4882a7e0c2e501b2a5e503ba800568b2
title: External Routing Technical Architecture and Process
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-presence-developer-guide/guides/omnichannel/source-files/omnichannel-external-routing-flow.md
canonical_url: https://developer.salesforce.com/docs/service/service-presence-developer-guide/guide/omnichannel-external-routing-flow.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 894e619f29a751c013de040d9298eafc973265a4d750f7e23c4585b9646fc0ff
products:
  - Service Cloud
---

# External Routing Technical Architecture and Process

See an overview of how external routing works to connect Salesforce with your external routing implementation.

The following image provides a visual description of how information is shared between Salesforce and your partner application.

![Overview of how information is passed between Salesforce and your partner application.](https://developer.salesforce.com/media/service-presence-developer-guide/external_routing_overview.png)

Information is shared using Salesforce APIs and the APIs for your partner application using the following process.

.

1.  Salesforce uses Change Data Capture to send event notifications to reps .

2.  Salesforce sends event notifications for new work items to the partner routing application.

3.  Partner routing application matches new work items with logged-in reps.

4.  Salesforce sends event notifications to the partner routing application after work is accepted, declined, or completed.

5.  Salesforce sends event notifications to the partner routing application after reps log out.


-   **[Salesforce API Resources for External Routing](https://developer.salesforce.com/docs/service/service-presence-developer-guide/guide/omnichannel-external-routing-resources.md)**  


    Use the following resources as you integrate your partner application with Omni-Channel.


