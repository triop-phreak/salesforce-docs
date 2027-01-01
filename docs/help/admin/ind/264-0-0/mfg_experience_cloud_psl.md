---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f87e06d17c94022d3e49dd6f24d0457eaa97317ae7f839e1ae282163030b8362
title: Experience Cloud Permission Set Licenses for Manufacturing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_experience_cloud_psl.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_experience_cloud_psl.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e5f72e19af45fc2cb7a70e57181ec84391328a47fbec0a2a2ae0d4082048bc0c
description: Grant partner users access to the Manufacturing Cloud features in Experience Cloud sites. Admins must assign the appropriate combination of permission set licenses to a user based on the user’s role. Permission set licenses give users access to the features that aren’t included in their user licenses.
products:
  - Manufacturing
release: "264"
---
# Experience Cloud Permission Set Licenses for Manufacturing Cloud

Grant partner users access to the Manufacturing Cloud features in Experience Cloud sites. Admins must assign the appropriate combination of permission set licenses to a user based on the user’s role. Permission set licenses give users access to the features that aren’t included in their user licenses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Some permission set licenses are associated with a permission set, and when you assign the permission set to a user, you automatically assign the permission set license. Other permission set licenses are assigned directly to a user. Users need both the appropriate permission sets and the permission set licenses to use the features in Manufacturing Cloud.

To find the permission set licenses available in your org, go to the Company Information page in Setup.

Review the permission set licenses required to use the revenue management features for sales agreements.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86475e77">Permission Set License Name</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86475e80">Who Needs The License</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d86475e83">What’s Included</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86475e77 ">Manufacturing Sales Agreements For Community Psl</td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d86475e80 ">Partner users who collaborate on sales agreements to track the planned and actual
              revenue, and quantity of products</td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d86475e83 ">Access to the objects that store sales agreement information in Experience Cloud
              sites.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86475e77 ">Manufacturing Advanced Account Forecast For Community Psl</td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d86475e80 ">Partner users who track and adjust forecasts</td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d86475e83 ">Access to the objects that store advanced account forecasting information in
              Experience Cloud sites. This permissio set license includes these objects: Account, Product,
              Advanced Account Forecast Fact Adjustment, Advanced Account Forecast Fact, Advanced Account
              Forecast Set Partner, and Advanced Account Forecast Set Use.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86475e77 ">Warranty Management For Experience Cloud</td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d86475e80 ">
              <p>Claim clerks at partner companies who submit and track warranty claims from Experience
                Cloud sites</p>
              <p style="margin-bottom:0;">They can also view warranty terms and service standards that warranty admins
                define</p>
            </td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d86475e83 ">Access to the objects that store warranty term, claim, and product information in
              Experience Cloud sites. This permission set license includes these objects: Assets, Claim
              Coverage Payment Adjustments, Claim Coverage Payment Details, Claim Coverages Claim Items,
              Claim Participants, Claims, Code Sets, Codeset Relationships, Product Fault Codes, Product
              Labor Codes, Product Related Materials, Warranty Term Coverages, and Warranty Terms.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86475e77 ">Warranty Supplier Recovery for Experience Cloud</td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d86475e80 ">Claim clerks at suppliers who review and adjudicate supplier recovery claims to
              reimburse manufacturers for defective parts that are covered by supplier recovery
              contracts</td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d86475e83 ">Access to the objects that store supplier recovery claims information in Experience
              Cloud sites, such as Claim, Claim Item, Contract, Sales Contract Lines, and Asset
              Warranties.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86475e77 ">Business Rules Engine Runtime for Communities</td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d86475e80 ">Partner users who track business rule engine outcomes and steps in Experience Cloud
              sites</td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d86475e83 ">Read access to the objects that store business rules engine information in Experience
              Cloud sites.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86475e77 ">Partner Visit Management for Experience Cloud</td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d86475e80 ">External users who manage action plans and visits to various partner locations</td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d86475e83 ">Access to the objects that store visit information in Experience Cloud sites, such as
              Action Plan, Action Plan Template Visit, Visited Party, and Visitor.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86475e77 ">Fleet Management for Experience Cloud</td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d86475e80 ">Customers and partners who monitor the operations of their fleets of assets</td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d86475e83 ">Access to the objects that store action plan information such as Fleet, Fleet
              Participant, and Fleet Asset.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86475e77 ">Inventory Search for Experience Cloud</td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d86475e80 ">Partners who use an inventory search experience to search for products and parts
              across various locations</td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d86475e83 ">Access to the objects that store inventory information such as Product Inventory
              Searchable Field, Product Item, Product, and Location.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86475e77 ">Criteria-Based Search and Filter for Experience Cloud</td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d86475e80 ">Partners and customers who use a search experience to search for information stored
              across various objects</td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d86475e83 ">—</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86475e77 ">Action Plans</td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d86475e80 ">Customers and partners can create action plan templates and assign action plans to
              records, such as visits and assets</td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d86475e83 ">Access to the objects that store fleet information such as Action Plan, Action Plan
              Template, and Recurrence Schedule.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86475e77 ">Rebate Management for Experience Cloud Users</td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d86475e80 ">Partners can submit rebate claims and proofs of sale to get incentives when they
              attain agreed-upon targets. This permission set is available only if you have the add-on
              license for Rebate Management.</td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d86475e83 ">Access to the objects that store rebate program and rebate claim information. This
              permission set license includes these objects: Program Rebate Type Benefit Mappings, Program
              Rebate Type Benefits, Program Rebate Type Filters, Program Rebate Type Payouts, Program
              Rebate Type Payout Sources, Program Rebate Type Products, Program Rebate Type References,
              Program Rebate Types, Rebate Claims, Rebate Member Aggregate Items, Rebate Member Product
              Aggregates, Rebate Payments, Rebate Payout Adjustments, Rebate Program Members, Rebate
              Programs, Received Documents, and Transaction Journals.</td>

          </tr>
          <tr class="">
            <td data-label="Permission Set License Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d86475e77 ">Ship and Debit Process Management for Experience Cloud</td>

            <td data-label="Who Needs The License" class="slds-cell-wrap" style="vertical-align:top;" headers="d86475e80 ">Partners can submit ship and debit claims and proofs of sale to get special prices and
              discounts for different products. This permission set is available only if you have the
              add-on license for Rebate Management.</td>

            <td data-label="What’s Included" class="slds-cell-wrap" style="vertical-align:top;" headers="d86475e83 ">Access to the objects that store ship and debit program and ship and debit claim
              information. This permission set license includes these objects: Account Account
              Relationships, Accounts, Party Role Relationships, Rebate Claim Adjustments, Rebate Claims,
              Rebate Member Claim Aggregates, Rebate Partner Special Pricing Term Benefits, Rebate Partner
              Special Pricing Terms, Rebate Payments, Rebate Program Members, Rebate Programs, Received
              Documents, and Transaction Journals.</td>

          </tr>
        </tbody>
      </table>