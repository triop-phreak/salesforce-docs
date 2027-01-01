---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 481e7e24de585a4be8ddd3b1f67a79d5a96afc8660b64d46b0a7036ddb902611
title: Track Supplier Recovery Claims from Your Manufacturing Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_warranties_suppliers_adjudicate_claims.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_suppliers_adjudicate_claims.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dba5498213619130eda2aeeb71082e29148a8e3e0ae3f5ff8cf2bcf710f12376
description: Suppliers review the supplier recovery claims raised by the manufacturer by using the Manufacturing Experience Cloud site. The claim adjudicator at the supplier approves or rejects the payout after thorough deliberation.
products:
  - Manufacturing
release: "264"
---
# Track Supplier Recovery Claims from Your Manufacturing Portal

Suppliers review the supplier recovery claims raised by the manufacturer by using the Manufacturing Experience Cloud site. The claim adjudicator at the supplier approves or rejects the payout after thorough deliberation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51207e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51207e63 ">To review and update Claims, Claim Items, Claim Coverages, Claim Coverage Payment
              Details, and Claim Participants:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51207e63 ">Warranty Supplier Recovery for Experience Cloud permission set</td>

          </tr>
        </tbody>
      </table>

Manufacturers create an Experience Cloud site for suppliers to review these claims. To determine the list of supplier recovery claims that suppliers can view using the Experience Cloud site, create a list view of claims based on the status when claims are visible to the suppliers. To filter out the claims that suppliers can’t view, select the Supplier Recovery Claim value for the Claim Type Code and list the permitted statuses for the Status field.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note Use field-level settings to choose the fields that suppliers can view or edit. For example, the Claim Item contains information on the asset that was repaired. If you do not wish to share this information with the supplier, the access to this entity can be removed for the supplier. For the claim coverage payment details, make the Claimed Amount read-only. The Total Adjusted Amount and Comment fields are editable.

Manufacturers create an Experience Cloud site for suppliers using the Manufacturing template. See [Set Up Experience Cloud Sites for Manufacturing](https://help.salesforce.com/s/articleView?id=ind.sa_admin_communityoverview_concept.htm&release=264.0.0&type=5 "Connect and collaborate with partners and customers by using Experience Cloud sites for Manufacturing. Admins can use Salesforce Experience Cloud to build branded partner portals and customer portals. Manufacturers can collaborate with partners by using partner portals to drive more sales, manage service operations, and help partners track the entire lifecycle of their assets. Manufacturers can use customer portals to connect with customers to give them visibility into their assets, orders, and warranties and to help them get the answers they need. Admins can create multiple sites based on their business needs, create partner and customer users, and control access to the information shared with the partner and customer users.").

The claims adjudicator at the supplier reviews the recovery claim from the manufacturer and collaborates with the Supplier Recovery Specialist at the manufacturer to process the claim. They can then fully or partially approve or reject a claim.

1. Log in to your Manufacturing Experience Cloud site.
2. To review a supplier recovery claim raised by a manufacturer, go to the menu item for the Claim object, and open a record.
3. Review the related claim item, claim coverage, and claim coverage payment detail records in the Related tab of the claim record.
4. To adjudicate the claim, specify the adjusted amount for each of the claim coverage payment details in the claim.
    
    The total adjusted amount on the claim shows the aggregated adjusted amount for the individual claim coverage payment details.
5. Save the supplier claim with the necessary status.