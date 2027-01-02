---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e53a78fe5d0352d0004f71813c5430b0f610333b54f4f1f592136729b8dae347
title: How to Reconstruct a Field from Its Diff Value
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-data-diff-event-fields-reconstruct.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-data-diff-event-fields-reconstruct.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ebf16fc574371eb2cc8a1573c4e6e547be38b3e4ae125c99274345b66638a08
products:
  - Salesforce Platform
---

# How to Reconstruct a Field from Its Diff Value

The value of a diff field is in the unified diff format. Use a diff utility to obtain the full field value from the diff.

For example, you can use the [Java Diff Utilities library](https://mvnrepository.com/artifact/com.googlecode.java-diff-utils/diffutils).

The following code sample shows the order of operations and the library tools used. The toLines() method, which you implement, splits the diff value into a list of lines. The BufferedReader Java object determines how the newline character is represented, so you don’t need to pass in the newLine value.

Next, patches are obtained from the diff lines through the Java diff utility method DiffUtils.parseUnifiedDiff(). The patches are the changes applied to the content. The `toLines()` method is called again to split the original content into lines. The patches are then applied to the original lines using the `DiffUtils.patch()` method.

You implement the `combineLines()` method to combine the updated lines into one string variable. The `newLine` variable is passed to `combineLines()` to reintroduce the original line breaks in the text. Set the `newLine` variable to the newline character sequence that was in the original content (`\r\n` or `\n`). For more information, see [Considerations for Newline Characters and Computing the SHA-256 Hash](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-data-diff-event-fields-considerations.md). The revised string variable is the reconstructed value from the diff that contains the updates.

The final step is to generate a SHA-256 hash value to validate that the original updated value matches the reconstructed value. To generate a hash, use the [Apache Common DigestUtils library](https://commons.apache.org/proper/commons-codec/apidocs/org/apache/commons/codec/digest/DigestUtils.html). After the hash is generated, compare it to the one sent in the event and ensure that both hash values are equal.

```nolang
public void BuildOriginalValueFromDiff(String original, String diff, String newLine) {
    // Split diff value into lines and get patches.
    List<String> diffLines = toLines(diff);
    Patch<String> patch = DiffUtils.parseUnifiedDiff(diffLines);

    // Split original text into lines.
    List<String> originalLines = toLines(original);

    // Apply patches to original lines, then combined lines.
    List<String> revisedLines = DiffUtils.patch(originalLines, patch);
    String revised = combineLines(revisedLines, newLine);

    // Generate SHA-256 hash on reconstructed value.
    String checkSum = DigestUtils.sha256Hex(revised);

    // Extract hash from the event diff field.

    // Compare extracted hash with generated hash and verify they are equal.
}

```

The following are examples of what to implement to split lines and combine lines.

```nolang
private List<String> toLines(String s) {
    BufferedReader rd = new BufferedReader(new StringReader(s));
    return rd.lines().collect(Collectors.toList());
}

private String combineLines(List<String> lines, String newLine) {
    StringBuilder sb = new StringBuilder();
    lines.forEach(l -> sb.append(l).append(newLine));
    sb.deleteCharAt(sb.length()-newLine.length());  // remove last newline added
    return sb.toString();
}

```

