---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5eb6ec4771dc95d1332ef3b220591a25ec4c7d62ed224c03fd78b91adf9bf37
title: Field Service in Government Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/government_cloud_field_service.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.government_cloud_field_service.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0463ab97829627bf3333dd450e4653bf1db4ddf86b29666d38d7480a820eec7
description: Manage your government mobile workforce, scheduling, and dispatching process while meeting compliance and security requirements with Field Service in Salesforce Government Cloud. The Field Service desktop site and mobile app lets agencies enhance constituent-based service delivery and customer satisfaction by providing timely and personalized on-demand services on Android, iOS, and offline.
products:
  - Government
  - Cross Cloud
release: "264"
---
# Field Service in Government Cloud

Manage your government mobile workforce, scheduling, and dispatching process while meeting compliance and security requirements with Field Service in Salesforce Government Cloud. The Field Service desktop site and mobile app lets agencies enhance constituent-based service delivery and customer satisfaction by providing timely and personalized on-demand services on Android, iOS, and offline.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Government Cloud Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To access the Field Service mobile app, users need the Field Service Mobile user license.</td></tr></tbody></table>

Field Service lets you optimize and streamline your field operations, from scheduling and dispatching to tracking and managing activities. With real-time visibility and intelligent automation, Field Service ensures timely and efficient service delivery. Field Service integrates with many Salesforce products, providing government agencies a unified platform for workforce collaboration with constituent relationship management.

## Compliance for Field Service in Government Cloud

Field Service is approved for Federal Risk and Authorization Management Program (FedRAMP) High and Department of Defense (DoD) Impact Level (IL) 5. Customers requiring connectivity to the DoD Non-Classified Internet Protocol Router (NIPR) network must use Field Service in Government Cloud Plus - Defense.

The Field Service mobile app operates within the FedRAMP authorization boundary, ensuring secure access, control over sensitive data and functionality. Within this framework, your mobile workforce can adhere to compliance standards, access customer information through mobile applications, letting them deliver efficient service on-site. By enforcing strict authorization protocols, Field Service maintains data integrity and confidentiality, fostering trust and compliance with regulatory requirements.

## Considerations and Limitations

Appointment Assistant

Appointment Assistant is an add-on feature for Government Cloud that helps mobile workers track customers' service experience. Appointment Assistant uses the Google Maps API to get the current location of the customer and mobile worker.

- For Government Cloud Plus, this feature is interoperable.
- For Government Cloud Plus - Defense, this feature isn't available.

Dispatch Management

Dispatch management is authorized for Government Cloud Plus and Government Cloud Plus - Defense. Dispatch management uses Google Maps for mapping capabilities, and this feature is off by default.

API calls from Salesforce to Google Maps are the authorization boundary of users of Field Service and are off by default. Customers can turn on this feature within Field Service Settings. From Setup, in the Quick Find box, enter and select **Field Service Settings**. Under Advanced Security Settings, select **Send geolocation and map data to Google and Apple**.

- For Government Cloud Plus, this feature is interoperable.
- For Government Cloud Plus - Defense, this feature isn't available.

Mobile Analytics

The Field Service mobile app sends analytics and crash report data to third-party systems that are outside the authorization boundary. These settings are controlled by Advanced Security Settings.

Advanced Security Settings are turned off by default. Customers can turn on this feature within Field Service Settings. From Setup, in the Quick Find box, enter and select **Field Service Settings**. Under Advanced Security Settings, select **Allow third parties to store mobile analytics data** to enable mobile analytics sharing, and select **Send crash reports to Firebase**.

#### See Also

- [Government Cloud Available Products and Features](https://help.salesforce.com/s/articleView?id=000396813&type=1&mode=1&language=en_US)
- [Salesforce Field Service](https://help.salesforce.com/s/articleView?id=service.fs_overview.htm&type=5&language=en_US)
- [Field Service Mobile App](https://help.salesforce.com/s/articleView?id=service.mfs_overview.htm&type=5&language=en_US)
- [Set Up Field Service](https://help.salesforce.com/s/articleView?id=service.fs_set_up.htm&type=5&language=en_US)
- [Get to Know Field Service Personas](https://help.salesforce.com/s/articleView?id=service.fs_personas.htm&type=5&language=en_US)