---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0de308fe423fc659f578f48e3ff70319fe4ec3b26b72211a5133f21c370b46ec
title: MDP Slowly Changing Dimensions Type 2
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mcidp_data_stream_types_crm_type2dim.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mcidp_data_stream_types_crm_type2dim.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6c06ebd278264fc72adf49cf43899a57d422ac8f14263dcc276aa92cb81be7d1
description: With CRM data, opportunity or lead attributes are updated over time because an opportunity can go through different stages. The CRM leads data stream type uses the slowly changing dimensions type 2 method to enable a data display suitable for these changes in dimension values. After a dimension’s value changes, the new value appears from the modification date and onwards. The value isn’t updated retroactively.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# MDP Slowly Changing Dimensions Type 2

With CRM data, opportunity or lead attributes are updated over time because an opportunity can go through different stages. The CRM leads data stream type uses the slowly changing dimensions type 2 method to enable a data display suitable for these changes in dimension values. After a dimension’s value changes, the new value appears from the modification date and onwards. The value isn’t updated retroactively.

![CRM data stream with changed data](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mcidp-264-0-0-production-enus/6ea21a7c-b623-43b5-9bb1-3174d8e8301e/mcidp/images/data_streams_crm_1.png)

The CRM data stream type includes four dimensions that work according to the slowly changing dimensions type 2 method:

- Status
- Stage
- Modified Date
- Expected Close Date

For the platform to display the data properly, you must map two crucial dimensions:

- Modified Date - This field is mandatory. It serves as the only date-type field in this data stream type. The lead modified date is the date on which the other type 2 dimensions lead stage, and lead status, changed.
- Opportunity Status – This field has a closed list of values. The Opportunity Status field must be mapped and contain one of these values. If the Opportunity Status isn’t mapped or it’s mapped incorrectly, it can cause discrepancies in your data. The platform refers to any value that isn’t one of the values, as CLOSED.
    - OPEN – The opportunity is ongoing.
    - CLOSED – The opportunity is resolved. After an opportunity is classified as CLOSED it doesn’t appear in dates past its last modified date.
    - DELETED – The opportunity isn’t relevant, the platform doesn’t display any appearances of the opportunity in the data. Because data from different platforms can contain different values, use a formula to map the Opportunity Status Dimension, for example:
        
        - IF(csv\['status'\] contains 'Open', 'OPEN', 'CLOSED')
        
        Or if you’re extracting the Opportunity Status from the Stage field:
        
        - IF(csv\['stage'\] contains 'Closed', 'CLOSED', 'OPEN')