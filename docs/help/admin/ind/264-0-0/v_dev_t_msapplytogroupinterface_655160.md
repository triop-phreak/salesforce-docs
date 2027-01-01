---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92efb49a6f3796fc39b865b688fd931e8fb79b32ae9c7d2696e001c77f7daace
title: MSApplyToGroupInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_msapplytogroupinterface_655160.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_msapplytogroupinterface_655160.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd82cbfad987f4a0a8bb62c118ab0781361915f45cf070df6f5edaaa6964c0b6
description: Provides a way to customize the experience of the multi-site ApplyToGroup process.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# MSApplyToGroupInterface

Provides a way to customize the experience of the multi-site ApplyToGroup process.

This interface supports pre- and post-processing hooks. For information about implementing pre- and post-processing hooks, see .

## Namespace

vlocity\_cmt

## Signature

Loosely typed

```
public Boolean invokeMethod(String methodName, Map<String, Object> input, Map<String, Object> output, Map<String, Object> options)
```

## Default Implementation

DefaultMSApplyToGroupImpl Class

## Other Implementations

None

## Usage

This interface is used in the multi-site ApplyToGroup process. The default implementation determines the standard behavior of various methods that are called through the ApplyToGroup process.

## Methods

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d291672e86">
              <p style="margin-bottom:0;">Method</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d291672e92">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d291672e86 ">
              <p style="margin-bottom:0;">

              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d291672e92 ">
              <p style="margin-bottom:0;">For each member of a group, returns a Boolean value that determines
                whether a discount should be copied.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d291672e86 ">
              <p style="margin-bottom:0;">

              </p>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d291672e92 ">
              <p style="margin-bottom:0;">For each member of a group, returns a Boolean value that determines
                whether a discount reference number should be regenerated or copied
                over.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Example Implementation

This example returns a Boolean value to determine if discounts should be copied for each member of a group and a separate Boolean value to determine if a discount reference number should be regenerated or copied over.

```
global class CustomMSApplyToGroupImpl implements vlocity_cmt.VlocityOpenInterface {
	public Boolean invokeMethod(String methodName, Map < String, Object > input, Map < String, Object > output, Map < String, Object > options) {
		if (methodName.equals('shouldCopyDiscounts')) {
			shouldCopyDiscounts(input, output);
			return true;
		} else if (methodName.equals('shouldRegenerateRefNums')) {
			shouldRegenerateRefNums(input, output);
			return true;
		}
		return false;
	}

	/*
	 * Returns discountId => boolean flag in shouldCopyDiscs map
	 */
	private void shouldCopyDiscounts(Map < String, Object > input, Map < String, Object > output) {
		Map < Id, Boolean > result = new Map < Id, Boolean > ();
		List < SObject > discounts = (List < SObject > ) input.get('discounts');
		Id memberId = (Id) input.get('memberId');
		vlocity_cmt__CpqMemberType__mdt memberType = (vlocity_cmt__CpqMemberType__mdt) input.get('memberType');
		for (SObject disc: discounts) {
			Boolean res = true;
			// Write your logic to set the flag
			result.put((Id) disc.get('Id'), res);
		}
		output.put('shouldCopyDiscs', result);
	}

	/*
	 * Returns discountId => boolean flag in shouldRegenerateRefs map
	 */
	private void shouldRegenerateRefNums(Map < String, Object > input, Map < String, Object > output) {
		Map < Id, Boolean > result = new Map < Id, Boolean > ();
		List < SObject > discounts = (List < SObject > ) input.get('discounts');
		Id memberId = (Id) input.get('memberId');
		vlocity_cmt__CpqMemberType__mdt memberType = (vlocity_cmt__CpqMemberType__mdt) input.get('memberType');
		for (SObject disc: discounts) {
			Boolean flag = true;
			// Write your logic to set the flag
			result.put((Id) disc.get('Id'), flag);
		}
		output.put('shouldRegenerateRefs', result);
	}
}
```