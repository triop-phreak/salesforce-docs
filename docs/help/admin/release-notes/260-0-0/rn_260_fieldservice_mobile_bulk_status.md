---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d8c7b4086be2f390d99d4efd13fdf66ef363d18fc4ddfd09e95d4fc6a8ee80a
title: Control Bulk Status Change Icon Visibility for Bundled Service Appointments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_260_fieldservice_mobile_bulk_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_260_fieldservice_mobile_bulk_status.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7c1fe2f2c6d05997bc57d3e0af01cca2a6e79400bbe69bf8f667188033b81286
description: Avoid mishaps by disabling the Bulk Status Change Icon for Bundled Service Appointments in the Field Service mobile app. Previously, the icon was visible by default. Mobile workers could easily change the status of all bundled appointments with a single tap, potentially causing issues for customers with specific validation rules.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Control Bulk Status Change Icon Visibility for Bundled Service Appointments

Avoid mishaps by disabling the Bulk Status Change Icon for Bundled Service Appointments in the Field Service mobile app. Previously, the icon was visible by default. Mobile workers could easily change the status of all bundled appointments with a single tap, potentially causing issues for customers with specific validation rules.

**Where:** This change applies to the Field Service mobile app in Android and iOS.

**How:** Set the **Attribute Key** to DISABLE\_BUNDLED\_SA\_EDIT\_BUTTON and the **Attribute Value** to True in the Connected App Settings.

#### See Also

- [_Salesforce Help_: **Manage Bundled Service Appointments on the Field Service Mobile App**](https://help.salesforce.com/s/articleView?id=service.mfs_appointment_bundling_use.htm&language=en_US)