---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9accc878b20ffaa9dc92b4bd22293c00140cc755baa88490ab505f61361da7bf
title: Fundraising Invocable Actions in Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_invocable_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_invocable_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b4c70502ed50bf46d92ea7b5866bba86ca09bb5714d39154aae7914266e884a
description: Learn about the object-level access that's required for using invocable actions in Fundraising.
products:
  - Nonprofit
release: "264"
---
# Fundraising Invocable Actions in Nonprofit

Learn about the object-level access that's required for using invocable actions in Fundraising.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5096e39">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d5096e39 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d5096e39 ">
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and
              <strong>Developer</strong> Editions with Nonprofit Cloud
            </p>
          </td>

        </tr>
      </tbody>
    </table>

Close Gift Commitment Action

   
| Object | Read | Create | Update |
| --- | --- | --- | --- |
| Gift Commitment | Yes | No | Yes |
| Gift Transaction | Yes | No | Yes |

Create Households for Person Accounts Action

   
| Object | Read | Create | Update |
| --- | --- | --- | --- |
| Account | Yes | Yes | No |
| Account Contact Relationship | Yes | Yes | No |
| Party Relationship Group | Yes | Yes | No |

Create Household Soft Credits for Gift Transactions Action

   
| Object | Read | Create | Update |
| --- | --- | --- | --- |
| Gift Transaction | Yes | No | No |
| Gift Soft Credit | Yes | Yes | No |
| Account | Yes | No | No |
| Account Contact Relationship | Yes | No | No |
| Party Relationship Group | Yes | No | No |

Manage Gift Default Designations Action

   
| Object | Read | Create | Update |
| --- | --- | --- | --- |
| Gift Commitment | Yes | No | No |
| Gift Designation | Yes | No | No |
| Gift Default Designation | Yes | Yes | Yes |

Manage Gift Transaction Designations Action

   
| Object | Read | Create | Update |
| --- | --- | --- | --- |
| Gift Designation | Yes | No | No |
| Gift Transaction | Yes | No | No |
| Gift Transaction Designation | Yes | Yes | Yes |

Manage Custom Gift Commitment Schedules Action

   
| Object | Read | Create | Update |
| --- | --- | --- | --- |
| Account | Yes | No | No |
| Gift Commitment | Yes | No | Yes |
| Gift Commitment Schedule | Yes | Yes | Yes |
| Gift Transaction | Yes | Yes | No |
| Gift Transaction Designation | Yes | No | No |

Manage Recurring Gift Commitment Schedule Action

   
| Object | Read | Create | Update |
| --- | --- | --- | --- |
| Gift Commitment | Yes | No | Yes |
| Gift Commitment Schedule | Yes | Yes | Yes |
| Gift Transaction | Yes | Yes | No |
| Gift Transaction Designation | Yes | No | No |

Manage Fundraising DPE Definitions

   
| Object | Read | Create | Upate |
| --- | --- | --- | --- |
| DonorGiftSummary | Yes | Yes | Yes |
| GiftDesignation | Yes | Yes | Yes |
| OutreachSummary | Yes | Yes | Yes |

Pause Gift Commitment Schedule Action

   
| Object | Read | Create | Update |
| --- | --- | --- | --- |
| Gift Commitment | Yes | No | Yes |
| Gift Commitment Schedule | Yes | Yes | Yes |
| Gift Transaction | Yes | Yes | No |
| Gift Transaction Designation | Yes | No | No |

Process Gift Commitment Action

   
| Object | Read | Create | Update |
| --- | --- | --- | --- |
| Account | Yes | No | No |
| Gift Commitment | Yes | No | Yes |
| Gift Commitment Schedule | Yes | No | No |
| Gift Transaction | Yes | Yes | No |
| Gift Transaction Designation | Yes | Yes | No |

Process Gift Entries Action

   
| Object | Read | Create | Update |
| --- | --- | --- | --- |
| Account | Yes | Yes | Yes |
| Gift Designation | Yes | No | No |
| Gift Soft Credit | Yes | Yes | Yes |
| Gift Transaction | Yes | Yes | Yes |
| Gift Transaction Designation | Yes | Yes | Yes |

Recalculate Household Names Action

   
| Object | Read | Create | Update |
| --- | --- | --- | --- |
| Account | Yes | No | Yes |
| Account Contact Relationship | Yes | No | No |

Resume Gift Commitment Schedule Action

   
| Object | Read | Create | Update |
| --- | --- | --- | --- |
| Gift Commitment | Yes | No | Yes |
| Gift Commitment Schedule | Yes | Yes | Yes |
| Gift Transaction | Yes | Yes | No |
| Gift Transaction Designation | Yes | No | No |

Update Processed Gift Entries Action

   
| Object | Read | Create | Update |
| --- | --- | --- | --- |
| Account | Yes | No | No |
| Gift Entry | Yes | Yes | Yes |
| Gift Transaction | Yes | No | No |

SEE ALSO:

- [Fundraising Invocable Actions](https://developer.salesforce.com/docs/atlas.en-us.nonprofit_cloud.meta/nonprofit_cloud/fundraising_actions_parent.htm)