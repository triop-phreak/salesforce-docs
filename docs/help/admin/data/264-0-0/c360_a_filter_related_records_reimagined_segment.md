---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5196c2f19a79f53db654aca89cc6984cbf5869fddfa7b583235c4f9c06ec370d
title: Filter Related Records in a Segment (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_filter_related_records_reimagined_segment.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_filter_related_records_reimagined_segment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38cfdd6cb6002e60083e1bb7d634333c8affe54aeea9b6b62c8fe5ca7cc0ccf4
description: Narrow a segment with records related to the object you segment on, such as email engagement.
products:
  - Data 360
release: "264"
---
# Filter Related Records in a Segment (Beta)

Narrow a segment with records related to the object you segment on, such as email engagement.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Reimagined Segment Builder is a beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/agreements/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this beta service is at the Customer's sole discretion.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

Open a standard segment in the reimagined builder. Know the related conditions you want, such as at least one email click.

1. In the Include or Exclude section, click **Add Filter**.
2. Select a field on a related object, such as Engagement Action on Email Engagement.
    
    The builder places the filter in a container. An attribute on the object you segment on appears as a regular filter card.
3. In the container header, review the related object and the count, such as Email Engagement, Count is at least 1. Under the header, set the attribute, the operator, and the value. For example, set Engagement Action to **Is Equal To** Click.
4. To add another condition on the same related records, click **Add condition**.
    
    For example, set Subject Line Text to **Contains** Winter. The conditions combine with AND or OR. The control reads Match all of the following conditions.
5. (Optional) To review or change how the related records are counted, open the container and show the advanced options. **Container Path** shows how the related object connects to the object you segment on, such as Individual > Email Engagement. To change the count, set the measurement, the operator, and the value. For example, set Count, At Least, and 1.
6. Click **Save Changes**.
    
    The card lists each condition, such as Email Engagement.Engagement Action **Is Equal To** Click.

The container uses your related-record conditions, and your aggregation if you set one, to decide who qualifies.