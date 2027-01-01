---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: acc198f46096bc871a7a35b60515bb3e0676645a9e5fa1db6d3d99337c996c3b
title: Disable Automatic Creation of Attendees
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/disable_automatic_creation_of_attendees.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.disable_automatic_creation_of_attendees.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5cf37ecb8c8fa4d9622929739ccf9eca3ceba57145024dc39dc3f544644f3d44
description: When a customer initiates an engagement with a CSR or CCA, an engagement attendee record that contains the name of the internal attendee—CSR or CCA—is automatically created. You can disable this automatic creation of internal attendees by turning off Auto-creation of Internal Attendee Record.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Disable Automatic Creation of Attendees

When a customer initiates an engagement with a CSR or CCA, an engagement attendee record that contains the name of the internal attendee—CSR or CCA—is automatically created. You can disable this automatic creation of internal attendees by turning off Auto-creation of Internal Attendee Record.

For a coherent user experience of the identity verification process, before you turn off autocreation of engagement attendee records for internal attendees, consider other ways to create the records. For example, the default Verify Customer Identity V2 and the Verify Linked Caller Identity flow templates create engagement attendee records for external attendees only. But you can customize the templates to create records for internal attendees too.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-identity_verification-264-0-0-production-enus/d0e2b592-5026-4450-920e-b9ceeb7a8b39/images/icon_note.png)

Note This setting disables or enables autocreation of engagement attendee records for internal attendees related to engagements that happen via both Open CTI and Omni-Channel.

1. From Setup, in the Quick Find box, enter Attendee Settings, and select **Attendee Settings**.
2. Turn off **Auto-creation of Internal Attendee Record**.