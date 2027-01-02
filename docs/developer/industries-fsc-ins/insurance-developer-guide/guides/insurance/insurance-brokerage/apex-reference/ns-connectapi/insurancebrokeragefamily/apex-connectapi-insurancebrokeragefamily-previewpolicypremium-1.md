---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 29f124c239488ba72a270f7adac023d7c71617b6896b36f19b919847b1286d30
title: previewPolicyPremium(premiumPreviewInput, policyId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/apex-reference/ns-connectapi/insurancebrokeragefamily/apex-connectapi-insurancebrokeragefamily-previewpolicypremium-1.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancebrokeragefamily-previewpolicypremium-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6cdd769a9729c4160bdb1124976685d8cb638cf172b77248105daee3bd634d46
products:
  - Insurance
---

# previewPolicyPremium(premiumPreviewInput, policyId)

Preview prorated and rolled-up premium amounts across a draft insurance policy hierarchy without creating or updating changes.

## API Version

68.0

## Requires Chatter

No

## Signature

`public static ConnectApi.PremiumPreviewRepresentation previewPolicyPremium(ConnectApi.PremiumPreviewInputRep premiumPreviewInput, String policyId)`


## Parameters

- _premiumPreviewInput_

  - : Type: [`ConnectApi.PremiumPreviewInputRep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-premium-preview-input-rep.md)

    Input representation of hierarchy-node references to compute. Omit or leave `references` empty to get only the policy-root amounts.

- _policyId_

  - : Type: String

    ID of the insurance policy (prefix `0YT`) to preview premiums for.

## Return Value

Type: [`ConnectApi.PremiumPreviewRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-premium-preview.md)

## Usage

Use this method when a brokerage sales or service workflow needs to preview rolled-up policy amounts for a Draft insurance policy before issue. Unlike committed lifecycle events such as issue, endorse, cancel, and renew, this method performs a read-only, in-memory calculation. It fetches the policy hierarchy, prorates and rolls up amounts, and returns the calculated amounts without updating roll-up fields, creating IPT or IPTD line items, or triggering billing.

Call this method from Apex or LWC in the same org to make an in-process Connect API call without HTTP session or remote-site configuration. For same-org automation, use this method instead of making an HTTP callout to the REST-based `premium-preview` resource.

Keep these behaviors in mind.

- **Whole-policy preview:** Pass an empty `PremiumPreviewInputRep`, or leave the `references` parameter null or empty to preview the entire policy. The response contains one entry for the policy root.
- **Per-node preview:** Provide up to 2,000 hierarchy-node IDs for policies, assets, participants, coverages, or surcharges. Results are returned in the same order as the requested `references`. Specify only the nodes you need to keep large-policy previews configurable.
- **Amounts:** Each successful result includes ten double fields on `amounts`, covering standard and term premium, fee, tax, commission, and totals. The response doesn't include top-level total fields; read amounts from `results`. For surcharge nodes, only `totalStandard` and `totalTerm` may be returned.
- **Per-node failures:** A reference record that isn’t in the hierarchy returns `INVALID_API_INPUT` on that result’s `errors` list. Other nodes still compute, and the method returns normally.
- **Request-level failures:** Conditions such as a disabled feature gate, invalid `policyId`, or more than 2000 references show `ConnectApi.ConnectApiException`. Wrap the call in `try`/`catch` when input isn’t trusted.
- **Calculation Parity:** For identical inputs, the returned amounts are intended to match what policy issue computes for the same node, so quoted and issued figures stay aligned.

## Example

These Apex examples show how to call `ConnectApi.InsuranceBrokerageFamily.previewPolicyPremium()`.

**Whole-policy preview (no references)**

Do not specify `references` so the API response returns a single policy-root entry in `results`.



```apex
Id policyId = '0YTxx000000004rGAA';
// Empty input ⇒ policy-level (root) amounts only.
ConnectApi.PremiumPreviewInputRep input = new ConnectApi.PremiumPreviewInputRep();
ConnectApi.PremiumPreviewRepresentation resp =
    ConnectApi.InsuranceBrokerageFamily.previewPolicyPremium(input, policyId);

// results.size() == 1; the single entry is the policy root.
ConnectApi.PremiumPreviewResultRepresentation root = resp.results[0];
System.assertEquals(policyId, root.recordId);
System.debug('totalStandard = ' + root.amounts.totalStandard); // e.g. 2204
System.debug('totalTerm = ' + root.amounts.totalTerm); // e.g. 2164
```

**Specific hierarchy nodes**

Pass `references` to return one result per node, in request order.



```apex
Id policyId = '0YTxx000000004rGAA';
ConnectApi.PremiumPreviewReferenceRep a1 = new ConnectApi.PremiumPreviewReferenceRep();
a1.recordId = '0YWxx00000000CvGAI'; // Asset A1
ConnectApi.PremiumPreviewReferenceRep p1 = new ConnectApi.PremiumPreviewReferenceRep();
p1.recordId = '0aoxx000000004rAAA'; // Participant P1
ConnectApi.PremiumPreviewInputRep input = new ConnectApi.PremiumPreviewInputRep();
input.references = new List<ConnectApi.PremiumPreviewReferenceRep>{ a1, p1 };
ConnectApi.PremiumPreviewRepresentation resp =
    ConnectApi.InsuranceBrokerageFamily.previewPolicyPremium(input, policyId);

// results[0] ⇒ A1, results[1] ⇒ P1
for (ConnectApi.PremiumPreviewResultRepresentation r : resp.results) {
    if (r.errors == null) {
        System.debug(r.recordId + ' totalStandard=' + r.amounts.totalStandard);
    } else {
        System.debug(r.recordId + ' FAILED ' + r.errors[0].errorCode + ': ' + r.errors[0].message);
    }
}
```

**Per-node failure handling**

A bad `references` fails only its own result; the method still returns a representation.



```apex
Id policyId = '0YTxx000000004rGAA';
ConnectApi.PremiumPreviewReferenceRep bogus = new ConnectApi.PremiumPreviewReferenceRep();
bogus.recordId = '1OPxx0000004C93GAE'; // not a hierarchy node
ConnectApi.PremiumPreviewInputRep input = new ConnectApi.PremiumPreviewInputRep();
input.references = new List<ConnectApi.PremiumPreviewReferenceRep>{ bogus };
ConnectApi.PremiumPreviewRepresentation resp =
    ConnectApi.InsuranceBrokerageFamily.previewPolicyPremium(input, policyId);

ConnectApi.PremiumPreviewResultRepresentation r = resp.results[0];
System.assertNotEquals(null, r.errors); // amounts == null, errors populated
System.debug(r.errors[0].errorCode); // e.g. INVALID_API_INPUT
```
