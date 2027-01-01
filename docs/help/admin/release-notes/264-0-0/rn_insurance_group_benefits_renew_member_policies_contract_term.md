---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9949805e605ab00b211ecf3605a6e142ddb1608e7e1809c123270afdc1fddb92
title: Renew Member Policies for the Next Contract Term
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_insurance_group_benefits_renew_member_policies_contract_term.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_group_benefits_renew_member_policies_contract_term.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 92b9967ad1def58e6591391bb1611ddffadca020cd0e03cebe301cfe3c2fc1a2
description: Renew eligible member policies for the next contract term when a renewed contract is available and the renewal enrollment window opens. Update the member roster and benefit plan elections through the renewal census, and then create new policies for eligible members and their dependents in a single bulk operation instead of renewing each policy individually. Each renewed policy links to its predecessor, where applicable, to preserve renewal history and ensure a consistent transition to the renewed contract.
products:
  - Cross Cloud
release: "264"
---
# Renew Member Policies for the Next Contract Term

Renew eligible member policies for the next contract term when a renewed contract is available and the renewal enrollment window opens. Update the member roster and benefit plan elections through the renewal census, and then create new policies for eligible members and their dependents in a single bulk operation instead of renewing each policy individually. Each renewed policy links to its predecessor, where applicable, to preserve renewal history and ensure a consistent transition to the renewed contract.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with Digital Insurance.

**How:** Create a renewed contract for the next coverage period, then create a Renewal group census. Upload the census and click **Renew Policies**. Alternatively, use the Group Renewal API to renew eligible member policies asynchronously.