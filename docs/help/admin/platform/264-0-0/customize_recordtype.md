---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41b9c7ca76fb79c4fe297597d79acd28dfe0254ec3c62691eb12faaa92f288f6
title: Tailor Business Processes to Different Record Types Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_recordtype.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_recordtype.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db0526153f70e548f0495b60f60a719f5ba6eecfa3cb893435e264901bf62278
description: Record types let you offer different business processes, picklist values, and page layouts to different users. You can create record types to differentiate your regular sales deals from your professional services engagements, offering different picklist values for each. Or you can display different page layouts for your customer support cases versus your billing cases.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Tailor Business Processes to Different Record Types Users

Record types let you offer different business processes, picklist values, and page layouts to different users. You can create record types to differentiate your regular sales deals from your professional services engagements, offering different picklist values for each. Or you can display different page layouts for your customer support cases versus your billing cases.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- **[Considerations for Creating and Updating Record Types and Picklists](https://help.salesforce.com/s/articleView?id=platform.customize_recordtype_considerations.htm&release=264.0.0&type=5)**  
    Keep these considerations in mind when working with record types and business process picklists.
- **[Create Record Types](https://help.salesforce.com/s/articleView?id=platform.creating_record_types.htm&release=264.0.0&type=5)**  
    Before creating record types, include all of the possible record type values in your master list of picklists. The master picklist is a complete list of picklist values that can be used in any record type.
- **[Use Record Types](https://help.salesforce.com/s/articleView?id=platform.recordtypes_example.htm&release=264.0.0&type=5)**  
    Here’s an example of how record types can work in your org. Let’s say you have two sales divisions, Hardware and Consulting, and only your Consulting division receives leads through seminars. You can choose to display the Seminar contact lead source for the Consulting division only.
- **[Edit Picklists for Record Types and Business Processes](https://help.salesforce.com/s/articleView?id=platform.editing_picklists_for_record_types_and_business_processes.htm&release=264.0.0&type=5)**  
    Customize the values in record type or business process picklists based on your organization’s unique needs.
- **[Limitations for Creating and Updating Record Types and Picklists](https://help.salesforce.com/s/articleView?id=platform.recordtypes_picklists_limitations.htm&release=264.0.0&type=5)**  
    Keep these limitations in mind when working with record types and business process picklists.
- **[Managing Multiple Business Processes](https://help.salesforce.com/s/articleView?id=platform.customize_processes.htm&release=264.0.0&type=5)**  
    Use multiple business processes to display different picklist values according to each user’s profile. Use multiple business processes to track separate sales, support, and lead lifecycles.
- **[Create Multiple Business Processes](https://help.salesforce.com/s/articleView?id=platform.creating_multiple_business_processes.htm&release=264.0.0&type=5)**  
    Follow these steps to create sales processes, support processes, lead processes, and solution processes.

#### See Also

- [How Is Record Type Access Specified?](https://help.salesforce.com/s/articleView?id=platform.permissions_record_type_access.htm&type=5&language=en_US)