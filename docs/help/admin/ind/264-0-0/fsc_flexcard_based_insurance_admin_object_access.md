---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a6fac533f9c0a59d9322e2dc08edd8bc1e96ccdc83f5c77e4e0e08c7d26146c7
title: Give FSC Insurance Users Access to Additional Objects (Optional)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flexcard_based_insurance_admin_object_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flexcard_based_insurance_admin_object_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f5d86bc011e4d45ac58ae3c657ea491ff7367b88f17598d01c7103dea5ec2ba
description: Give agents access to the master list of coverage types. With access to this list, an agent can better sell policies and help customers with their existing policies. To let an agent handle many-to-many relationships between claims and cases, claims and assets, and assets and policy participants, enable many-to-many relationships. For example, when many-to-many relationships are enabled, an agent can handle multiple claims through one case or have multiple cases handling one claim. Unlock the capability to let multiple producers work on the same policy. A large commercial insurance policy typically requires a team of agents and service reps to work in tandem to manage the policy. After you enable these options, you can't disable them.
products:
  - Financial Services
release: "264"
---
# Give FSC Insurance Users Access to Additional Objects (Optional)

Give agents access to the master list of coverage types. With access to this list, an agent can better sell policies and help customers with their existing policies. To let an agent handle many-to-many relationships between claims and cases, claims and assets, and assets and policy participants, enable many-to-many relationships. For example, when many-to-many relationships are enabled, an agent can handle multiple claims through one case or have multiple cases handling one claim. Unlock the capability to let multiple producers work on the same policy. A large commercial insurance policy typically requires a team of agents and service reps to work in tandem to manage the policy. After you enable these options, you can't disable them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Insurance Settings, and then select **Insurance Settings**.
2. To give an agent access to the master list of coverage types, enable **Access Master List of Coverage Types**.
    
    After you enable this option, you can see these additional objects: Product Coverage and Coverage Type. And you can see the Coverage Type field (a lookup to the Coverage Type object) on the Insurance Policy Coverage object.
3. To let an agent handle many-to-many relationships between claims and cases, claims and assets, and assets and policy participants, enable **Use Many-to-Many Relationships**.
    
    After you enable this option, you can see these additional objects: Claim Case, Insurance Claim Asset, and Insurance Policy Member Asset.
4. To let multiple producers work on the same policy, enable **Let Multiple Producers Work on the Same Policy**.
    
    After you enable this option, you can see an extra object, Producer Policy Assignment.