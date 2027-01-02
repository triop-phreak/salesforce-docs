---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5ddc2ae63323f0e4089b513124172fb46336bdd79b493f88f07b801030f2d72e
title: Run Salesforce CLI Using a Docker Image
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-setup/guides/sfdx-setup/sfdx-setup-docker.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-setup/guide/sfdx-setup-docker.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a5849b06f18a9a44cd25b71d7452a1e51e37ea87e370b5f5bab54f4c1f6aef18
products:
  - Salesforce Platform
---

# Run Salesforce CLI Using a Docker Image

Salesforce publishes Docker container images for Salesforce CLI on Docker Hub. We follow the same release process as our installers and `npm` packages. Each week we publish a Docker container image for that week’s release candidate (`latest-rc)`. The following week we retag the image as `latest`. You can run the `latest` or `latest-rc` CLI versions, or a specific numbered version.

For each Salesforce CLI version, we provide two flavors:

- slim—The CLI installed on Linux with a TAR file, plus OpenJDK 11.
- full—The CLI installed on Linux with npm on a full Node.js installation, plus OpenJDK 11 and additional utilities such as `jq`.

Refer to [this Web page](https://hub.docker.com/r/salesforce/cli/tags) or the following table to determine the name of the image you want to use.

| Salesforce CLI Version Type          | Docker Hub Image Name           |
| ------------------------------------ | ------------------------------- |
| Slim latest release                  | `salesforce/cli:latest-slim`    |
| Full latest release                  | `salesforce/cli:latest-full`    |
| Slim release candidate               | `salesforce/cli:latest-rc-slim` |
| Full release candidate               | `salesforce/cli:latest-rc-full` |
| Slim specific version, such as 2.0.1 | `salesforce/cli:2.0.1-slim`     |
| Full specific version, such as 2.0.1 | `salesforce/cli:2.0.1-full`     |

For example, to pull and run the slim CLI release candidate image:

```nolang
docker pull salesforce/cli:latest-rc-slim
docker run -it salesforce/cli:latest-rc-slim
```

Then you can run Salesforce CLI commands, such as:

```nolang
sf version
```

To exit the Salesforce CLI Docker container:

```nolang
exit
```

You can also remotely execute commands from outside the container after you have it running and know the container ID:

```nolang
docker exec -it 8b1e2696a243 bin/bash sf version
```

**See Also**

- [_Docker Hub_: The official Dockerfile for Salesforce DX.](https://hub.docker.com/r/salesforce/cli)
