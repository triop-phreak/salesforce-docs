---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1281bc187bd9c9ec067e3d10acf5c93d3be0b0fa08b43bcb363c0aa55a7bdfd9
title: Types of Relationships in ARC
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_arc_associations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_arc_associations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1313fc43841ec24d866bc5112ee7b1ff6781e2a29605986fb3566ff78b44a386
description: ARC helps users understand relationships among people and businesses by presenting them in an interactive display component. Each relationship type is displayed differently in the interactive ARC visualization.
products:
  - Financial Services
release: "264"
---
# Types of Relationships in ARC

ARC helps users understand relationships among people and businesses by presenting them in an interactive display component. Each relationship type is displayed differently in the interactive ARC visualization.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

ARC displays the following types of account relationships and other related records:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Account-Account Relationships</strong> (AARs)</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>The relationship between businesses, institutions, and groups. </p>
              <p>For example, a household can have AARs with a law firm, hospital, accounting firm, or
                bank. </p>
              <p>Relationships between accounts (AAR) are categorized by the following predefined
                Association Types:</p>
              <ul>
                <li>Group: Indicates that an Account is a group that contains other accounts. For example,
                  a parent company account can have a Group Relationship with one or more subsidiary
                  accounts. Or, a household can be a group with related members. </li>

                <li>Member: Indicates that the first account belongs to the second account in some way. For
                  example, a person account can be a member of a household account.</li>

                <li>Peer: Indicates that the primary and secondary accounts are related, but don’t contain
                  or control each other. For example, a business account can have a Peer relationship to
                  another business that is an important supplier.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Account-Contact Relationships</strong> (ACRs)</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>The relationship between a person and a business or other account. ACRs can aggregate
                contact details in a group account. Assign roles to contacts in a group account, such as
                primary, spouse, and dependent.</p>
              <p style="margin-bottom:0;">For example, a business can have an ACR with the person who acts as the business’
                vendor.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;"><strong>Contact-Contact Relationships </strong>(CCRs) </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>The relationship between two people that aren’t within the same household or account.
                CCR relationships help you develop referrals, leads, and opportunities. </p>
              <p style="margin-bottom:0;">For example, the
                relationship between a borrower and a lender can be a CCR. </p>
            </td>

          </tr>
        </tbody>
      </table>