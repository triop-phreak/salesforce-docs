---
product: API Governance
---

# Instance Conformance

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

You can check for API instance information conformance using a custom or MuleSoft-provided ruleset.
A ruleset provided by MuleSoft that validates API instance information is:

- Mule API Management Best Practices

After Anypoint API Governance identifies conformance issues in your API instances:

1.  View the governance validation report to get information about the issues.

2.  If the issues are in the instance configuration, fix the instance using API Manager.

3.  If the issues are instance-related issues in the specification, fix the specification using
    Design Center.

Use the information in the
[governance validation report](find-and-fix-conformance-issues#governance-validation-report) to
determine why the conformance failed.

## View Rule Details in the Rulesets

For more information about fixing the issues, open the ruleset in Exchange and view the descriptions
and messages for the rules that your API doesn’t conform to.

### Example Rules and Recommended Fixes

The following table shows some example rules and the actions to take to fix conformance to those
rules:

<table><colgroup><col> <col> <col></colgroup><thead><tr><th>Rule</th><th>Aspect</th><th>Recommended Fix</th></tr></thead><tbody><tr><td><div><div><p>&lt;policy-name-a&gt; policies should be configured before &lt;policy-name-b&gt; policies</p></div></div></td><td><div><div><p>An instance ID</p></div></div></td><td><div><div><p>In API Manager, rearrange the policies for the instance as suggested in the rule.</p></div></div></td></tr><tr><td><div><div><p>The API instance has no &lt;policy-name&gt; policy applied</p></div></div></td><td><div><div><p>An instance ID</p></div></div></td><td><div><div><p>In API Manager, add the specified policy to the instance.</p></div></div></td></tr><tr><td><div><div><p>All API Instances server URLs should be described in the API specification</p></div></div></td><td><div><div><p>A specification</p></div></div></td><td><div><div><p>Edit the specification and add descriptions for all its API instance URLs.</p></div></div></td></tr></tbody></table>

## See Also

- [Governing API Instances](../api-manager/latest/govern-api-instances)

- [Monitoring API Conformance](monitor-api-conformance)

- [Specification Conformance](find-conformance-issues)
