---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3064529f160a24d626b48a43e34b9ab9fbd998f45c80c11e8ddb8433013e6e54
title: Clone Group Census Data for Group Benefits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_clone_group_census.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_clone_group_census.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f0870bb98db65a321ac3a58b725d34875ad90fcc55d0b7741927d866f0ce3d4c
description: Copy an existing group census, including its members, plan selections, and plan attributes, so you can reuse it across phases of the group benefits lifecycle without uploading member information again.
products:
  - Insurance
release: "264"
---
# Clone Group Census Data for Group Benefits

Copy an existing group census, including its members, plan selections, and plan attributes, so you can reuse it across phases of the group benefits lifecycle without uploading member information again.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

Census cloning is an asynchronous operation that copies an existing group census and its complete member hierarchy into a new group census. Cloning preserves member data, plan selections, and plan attributes from the source census.

Use census cloning to:

- Compare plan costs across different configurations for the same group of members before committing to a lifecycle operation.
- Move a finalized quoting census to the enrollment or contract phase by re-pointing member plan references from quote line items to contract group plans.
- Reuse the same census for multiple quotes when evaluating plan options side by side.

- **[How Deep Clone Works](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_deep_clone_how_it_works.htm&release=264.0.0&type=5)**  
    Deep Clone copies a group census hierarchy into a target census, and it can re-point member plan references between quote line items and contract group plans in the same operation.
- **[Census Lifecycle: Where Deep Clone and Field Mapping Apply](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_census_lifecycle_deep_clone_field_mapping.htm&release=264.0.0&type=5)**  
    Deep Clone and Field Mapping apply at different points in the census lifecycle, depending on whether the group is moving from quote to enrollment or starting an endorsement or renewal.