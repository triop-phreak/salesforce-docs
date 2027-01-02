---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 13cc81bcddbe542ce1ff4a0122889f3b7a12b506556caf191ff917313f723f7f
title: Span Server-Side JavaScript Blocks with AMPScript Control Statements
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_spanSSJSBlocks.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_spanSSJSBlocks.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c367a3431afe1e10351bd883c4bf30d7df7376245c50b887faa8fc1ad9a53a82
products:
  - Marketing Cloud Engagement
---
# Span Server-Side JavaScript Blocks with AMPScript Control Statements

Server-side JavaScript blocks can span these content types:

- HTML
- Text
- Personalization Strings
- AMPscript

Use this sample code as an example to construct your own content. Close all script blocks before moving on to the next content type.

```
<script runat=server language=javascript>
var Count = 0;
if (Count < 1)
{
</script>
    <p> If Case </p>
    %%[
        VAR @v1         SET @v1 = 0         FOR @v1 = 1 TO 5 DO]%%
            <p>This is loop %%=v(@v1)=%% </p>
        %%[ NEXT ]%%
<script runat=server language=javascript>
}
else if (Count > 1)
{
</script>
    <p> Else If Case </p>
<script runat=server>
}
else
{
</script>
    <p> Else Case </p>
<script runat=server>
}
</script>
```
