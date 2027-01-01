---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd2ab15565e20f6ad1c852979ced41daf9fc771ad707335b717c3d734cd69df9
title: Use Encrypted Data in Formulas
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_formulas.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_formulas.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b407b56334b1493c76737c7928bdb12125eb481f182711d951a3fa67ced5444b
description: Use custom formula fields to quickly find encrypted data. Shield Platform Encryption is compatible with several operators and functions, and can render encrypted data in text, date, and date/time formats, and reference quick actions.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Use Encrypted Data in Formulas

Use custom formula fields to quickly find encrypted data. Shield Platform Encryption is compatible with several operators and functions, and can render encrypted data in text, date, and date/time formats, and reference quick actions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Salesforce Classic (not available in all orgs) and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Salesforce Shield or Shield Platform Encryption licenses.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in <strong>Developer</strong> Edition.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Shield Platform Encryption. Read about implementing field-level encryption using Shield Extension in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note Formula fields that reference encrypted data are supported only in Salesforce Classic. They aren't supported in Lightning Experience or via SOQL. If you work exclusively in Lightning Experience or have dependencies on formula fields that require Lightning Experience, we recommend that you don't reference encrypted fields in formulas. The following examples apply to Salesforce Classic.

## Supported Operators, Functions, and Actions

Supported operators and functions:

- `&` and `+` (concatenate)
- `BLANKVALUE`
- `CASE`
- `HYPERLINK`
- `IF`
- `IMAGE`
- `ISBLANK`
- `ISNULL`
- `NULLVALUE`

Also supported:

- Spanning
- Quick actions

Formulas can return data only in `text`, `date`, or `date/time` formats.

## `&` and `+` (Concatenate)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25.5%">
          <col style="width:74.5%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <strong>This works:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">(encryptedField__c &amp; encryptedField__c)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <strong>Why it works:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">This formula works because <code>&amp;</code> is supported.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <strong>This doesn’t work:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">LOWER(encryptedField__c &amp; encryptedField__c)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <strong>Why it doesn’t work:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;"><code>LOWER</code> isn’t a supported
              function, and the input is an encrypted value.</td>

          </tr>
        </tbody>
      </table>

## Case

`CASE` returns encrypted field values, but doesn’t compare them.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25.5%">
          <col style="width:74.5%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <strong>This works:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">CASE(custom_field__c, "1", cf2__c, cf3__c))</code></pre>
              <p style="margin-bottom:0;">
                where either or both <code>cf2__c</code> and <code>cf3__c</code> are
                encrypted</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <strong>Why it works:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><code>custom_field__c</code> is compared
                to “1”. If it’s true, the formula returns <code>cf2__c</code> because it’s not
                comparing two encrypted values.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <strong>This doesn’t work:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">CASE("1", cf1__c, cf2__c, cf3__c)</code></pre>
              <p style="margin-bottom:0;">
                where <code>cf1__c</code> is encrypted</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <strong>Why it doesn’t work:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">You can’t compare encrypted values.</td>

          </tr>
        </tbody>
      </table>

## `ISBLANK` and `ISNULL`

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25.5%">
          <col style="width:74.5%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <strong>This works:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">OR(ISBLANK(encryptedField__c), ISNULL(encryptedField__c))</code></pre>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <strong>Why it works:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Both <code>ISBLANK</code> and <code>ISNULL</code> are supported. <code>OR</code> works in this example
                because <code>ISBLANK</code> and <code>ISNULL</code> return a Boolean value,
                not an encrypted value.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Spanning

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25.5%">
          <col style="width:74.5%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <strong>This works:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">(LookupObject1__r.City &amp; LookupObject1__r.Street) &amp;
 (LookupObject2__r.City &amp; LookupObject2__r.Street) &amp;
  (LookupObject3__r.City &amp; LookupObject3__r.Street) &amp;
   (LookupObject4__r.City &amp; LookupObject4__r.Street)</code></pre>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <strong>How and why you use it:</strong>
            </td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Spanning retrieves encrypted data from multiple entities. For
                example, let’s say you work in the customer service department
                for Universal Containers. A customer has filed a case about a
                distribution problem, and you want to see the scope of the
                issue. You want all the shipping addresses related to this
                particular case. This example returns all the customers’
                shipping addresses as a single string in your case layout.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Validation

The encryption validation service checks your org to make sure that it’s compatible with encrypted formula field types.

When you encrypt a given field, the validation service:

- Retrieves all formula fields that reference the field
- Verifies that the formula fields are compatible with encryption
- Verifies that the formula fields aren’t used elsewhere for filtering or sorting

## Limits

Up to 200 formula fields can reference a given encrypted custom field. A field that is referenced by more than 200 formula fields can’t be encrypted. If you must reference an encrypted custom field from more than 200 formula fields, contact Salesforce.

When you specify multiple fields to encrypt at one time, the 200-field limit is applied to the whole batch. If you know that you’re encrypting fields that have multiple formula fields pointing to them, encrypt those fields one at a time.

#### See Also

- [General Shield Platform Encryption Considerations](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_considerations_general.htm&release=264.0.0&type=5 "These considerations apply to all data that you encrypt by using Shield Platform Encryption.")