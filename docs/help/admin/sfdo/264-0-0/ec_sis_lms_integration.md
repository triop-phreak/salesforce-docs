---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ba5dcb1acf98fe468f2494e4e799c6f572bb8fe02e68857f975e79999c075b3a
title: Student Information System and Learning Management Systems Integration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_sis_lms_integration.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_sis_lms_integration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 63a53bb6d02fd69cd4fa983798e6ff785370eba457c0ca2b33b5985cb1f800d9
description: MuleSoft Anypoint and Flow connectors synchronize data between your student information system (SIS) and learning management systems (LMS). Out-of-the-box Anypoint connectors integrate with Canvas, Moodle, Blackboard, and D2L Brightspace. For simpler use cases with fewer transformations, use a Flow-based Canvas connector.
products:
  - Education
release: "264"
---
# Student Information System and Learning Management Systems Integration

MuleSoft Anypoint and Flow connectors synchronize data between your student information system (SIS) and learning management systems (LMS). Out-of-the-box Anypoint connectors integrate with Canvas, Moodle, Blackboard, and D2L Brightspace. For simpler use cases with fewer transformations, use a Flow-based Canvas connector.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Editions Needed"><caption>Editions Needed</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Flow connector requires the MuleSoft for Flow: Integration add-on.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The MuleSoft Anypoint connectors require the MuleSoft Integration SF - Starter or the MuleSoft Integration SF - Advanced add-on.</td></tr></tbody></table>

Depending on the data to synchronize, create Mule flows to leverage the connectors. Use the pre-built integration connectors to:

- Automate user provisioning in the LMS with SIS data
- Create and manage course sections
- Synchronize enrollments for faculty, teaching staff, and students.

By establishing a bi-directional data flow, the connectors synchronize course structures and assessment components, push final and component grades from the LMS to the SIS, and more.

Anypoint Connector for Blackboard (Beta)

Create a Mule flow to leverage the connector to synchronize data with Blackboard.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note

Anypoint Connector for Blackboard is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

See [Anypoint Connector for Blackboard](https://docs.mulesoft.com/blackboard-connector/latest/).

Anypoint Connector for Canvas

Create a Mule flow to leverage the connector to synchronize data with Canvas.

See [Anypoint Connector for Canvas](https://docs.mulesoft.com/canvas-connector/latest/).

Anypoint Connector for D2L Brightspace (Beta)

Create a Mule flow to leverage the connector to synchronize data with D2L Brightspace.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note Anypoint Connector for D2L Brightspace is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

See [Anypoint Connector for D2L Brightspace](https://docs.mulesoft.com/d2l-brightspace-connector/latest/).

Anypoint Connector for Moodle (Beta)

Create a Mule flow to leverage the connector to synchronize data with Moodle.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note Anypoint Connector for Moodle is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

See [Anypoint Connector for Moodle](https://docs.mulesoft.com/moodle-connector/latest/).

MuleSoft for Flow: Integration connectors, Canvas Connector

Create a Mule flow to leverage the connector for simpler use cases with fewer transformations between the student information system and Canvas.

See:

- Canvas Connector at [MuleSoft for Flow: Integration connectors](https://help.salesforce.com/s/articleView?id=platform.automate_flow_ref_third_party_canvas.htm&language=en_US)
- [Create a Flow with a Third-Party Connector as an Action](https://help.salesforce.com/s/articleView?id=platform.automate_build_flow_esct_third_party_as_action.htm&language=en_US&type=5)