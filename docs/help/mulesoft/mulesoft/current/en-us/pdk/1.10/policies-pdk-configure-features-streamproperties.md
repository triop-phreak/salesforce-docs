---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6dcea2336506f03b0887976ba2e2416b3cbc0d7459e7e9568a982e05a529a73f
title: Sharing Data Between Policies
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/pdk/1.10/policies-pdk-configure-features-streamproperties.md
canonical_url: https://docs.mulesoft.com/pdk/1.10/policies-pdk-configure-features-streamproperties
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 99279070fe32c321ae65e4f61842c47a624e6b3d5b6a1d803b9b3f8267ef6a1f
description: MuleSoft Documentation Site
products:
  - Omni Gateway Policy Development Kit (PDK)
release: "1.10"
latest: false
---
---
product: Omni Gateway Policy Development Kit (PDK)
version: 1.10
---

# Sharing Data Between Policies

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The `StreamProperties` injectable provides an interface to:

- Consume properties set by other policies that are processing the same request.

- Broadcast properties so that the other policies can consume them.

To share data, `StreamProperties` implements the `PropertyAccessor` trait:

```Rust
pub trait PropertyAccessor {
    fn read_property(&self, path: &[&str]) -> Option<Bytes>;
    fn set_property(&self, path: &[&str], value: Option<&[u8]>);
}
```

The following example shows a simple filter that reads a property from the stream and then writes
another parameter to it:

```Rust
async fn request_filter(stream: StreamProperties) -> Flow<()> {
    let incoming = String::from_utf8(stream.read_property(&["incoming_property"]).unwrap_or_default()).unwrap_or_default();

    logger::info!("Recieved incoming prop {}", incoming);

    let outgoing = "outgoing".as_bytes();

    stream.set_property(&["outgoing_property"], Some(outgoing));

    Flow::Continue(())
}

#[entrypoint]
async fn configure(launcher: Launcher) -> Result<()> {
    let filter = on_request(|stream| request_filter(stream));
    launcher.launch(filter).await?;
    Ok(())
}
```

## See Also

- [Injecting Parameters](https://docs.mulesoft.com/pdk/1.10/policies-pdk-configure-features-inject-parameters)
