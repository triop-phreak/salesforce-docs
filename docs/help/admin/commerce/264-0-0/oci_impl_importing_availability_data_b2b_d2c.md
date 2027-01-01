---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0878b06a3eec2504d7a2fb49a4f1e4927a42cdb2f801ca32ceaa390324b536ed
title: Considerations for Importing Product Availability into Omnichannel Inventory
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/oci_impl_importing_availability_data_b2b_d2c.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.oci_impl_importing_availability_data_b2b_d2c.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e8e4276390c10e8f45db7bee492b254c3b3cbc19cd702b80798cbcb853ab555
description: Keep these considerations in mind when initially importing product availability data for locations and location groups.
products:
  - Commerce
  - Omnichannel Inventory
release: "264"
---
# Considerations for Importing Product Availability into Omnichannel Inventory

Keep these considerations in mind when initially importing product availability data for locations and location groups.

Adding or removing locations or location groups after loading inventory availability data can trigger large availability data and cache updates. If you need to make changes, schedule the update during low-order traffic times or change one item at a time.

- Schedule location graph changes for times with low-order traffic.
- If you have scheduled imports, pause them until the changes are complete.
- Add or remove only one location or location group at a time.
- After making a change, wait for the update to finish before importing new inventory availability data.

When using Omnichannel Inventory console app, be sure to select **Sync with OCI** when creating locations and location groups.