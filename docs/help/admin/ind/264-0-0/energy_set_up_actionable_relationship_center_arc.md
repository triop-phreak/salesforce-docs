---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 034fce1a2695aac9d1931dba66dd66859d560024bfffb7ead738c88618102224
title: Set up Actionable Relationship Center (ARC) for Contact Center Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_set_up_actionable_relationship_center_arc.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_set_up_actionable_relationship_center_arc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee2ad2b61d384a100b1eaaa2c65cc68238dcc5b9a1e530351be098f355813832
description: Use Actionable Relationship Center to track and visualize account, premises, service point, and asset relationships.
products:
  - Energy and Utilities
release: "264"
---
# Set up Actionable Relationship Center (ARC) for Contact Center Console

Use Actionable Relationship Center to track and visualize account, premises, service point, and asset relationships.

Actionable Relationship Center (ARC) lets you view your customers' relationships in an easy-to-navigate graph. ARC helps you understand relationships among people and businesses by presenting them in interactive components.

To learn more about ARC, visit [Actionable Relationship Center (ARC)](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_arc_overview.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)

Note In ARC, Premises objects are displayed only when the Account object is linked to a Service Account object and a Premises object.

1. Create a relationship graph with ARC:
    1. From Setup, in the Quick Find box, enter Actionable, and then select **Actionable Relationship Center**.
    2. Click **New Relationship Graph**.
    3. Create a relationship graph based on the configuration of your accounts, premises, service points, and assets.
    4. Save your changes.
2. Place the ARC component on the Relationship tab of the Account page:
    1. From Setup, in the Quick Find box, enter Lightning App, and then select **Lightning App Builder**.
    2. Click **Account\_Utility\_Console\_LEX\_Page**.
    3. Click **Edit**.
    4. Select the **Relationship** tab.
    5. From the **Components** section, drag the **ARC Relationship Graph** component to the Account page.
    6. Enter the name of the graph you created.
    7. Save your changes.