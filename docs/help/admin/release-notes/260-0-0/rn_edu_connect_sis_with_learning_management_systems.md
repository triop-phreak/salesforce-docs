---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4aeecd06d54ba39329cf47287f3f8e959b4e8039b5dd758abc685810188cc0e
title: Connect Your Student Information System with Learning Management Systems
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_edu_connect_sis_with_learning_management_systems.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_edu_connect_sis_with_learning_management_systems.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f83c8806be03b239a58146e44fa64fea2281bcdbd34ffedb5d83596a45b39f28
description: Synchronize data between your student information system (SIS) and learning management systems (LMS) by using MuleSoft Anypoint or Flow connectors. Connect to Canvas, Moodle, Blackboard, and D2L Brightspace by using the out-of-the-box Anypoint connectors, or use a Flow-based Canvas connector for simpler use cases with fewer transformations.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Connect Your Student Information System with Learning Management Systems

Synchronize data between your student information system (SIS) and learning management systems (LMS) by using MuleSoft Anypoint or Flow connectors. Connect to Canvas, Moodle, Blackboard, and D2L Brightspace by using the out-of-the-box Anypoint connectors, or use a Flow-based Canvas connector for simpler use cases with fewer transformations.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer Editions. To use the Flow connector, MuleSoft for Flow: Integration add-on is required. To use the MuleSoft Anypoint connectors, MuleSoft Integration SF - Starter or the MuleSoft Integration SF - Advanced add-on is required.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_note.png)

Note Anypoint Connector for Blackboard, Anypoint Connector for D2L Brightspace, and Anypoint Connector for Moodle are pilot or beta services that are subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of these pilot or beta services is at the Customer's sole discretion.

**Who:** Users with the Manage Integration Connections permission can manage MuleSoft for Flow: Integration connections.

**Why:** Use SIS data to automate LMS user provisioning, create and manage course sections, and synchronize enrollments for faculty, teaching staff, and students. Push final and component grades from the LMS to the SIS to establish a bidirectional data flow, and synchronize course structures and assessment components.

**How:** Create Mule flows in MuleSoft Anypoint Studio to synchronize data between SIS and LMS by using the Anypoint Connector for Blackboard (Beta), Anypoint Connector for Canvas, Anypoint Connector for D2L Brightspace (Beta), or Anypoint Connector for Moodle (Beta). Alternatively, to facilitate data and information exchange between Canvas and your student information system for simpler use cases with fewer transformations, use the MuleSoft for Flow: Integration connector for Canvas in your flows.

#### See Also

- [_Salesforce Help_: Student Information System and Learning Management Systems Integration (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=sfdo.ec_sis_lms_integration.htm&language=en_US)
- [Anypoint Connectors Release Notes (can be outdated or unavailable during release preview)](https://docs.mulesoft.com/release-notes/connector/anypoint-connector-release-notes)