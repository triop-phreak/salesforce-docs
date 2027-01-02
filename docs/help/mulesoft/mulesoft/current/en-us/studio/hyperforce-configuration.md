---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 895904ef0f0a49f9af3292a16568b9c35936576dc72d297752bdfdf20c1d9ecb
title: Configure Anypoint Studio to Use a Specific Control Plane Region
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/studio/hyperforce-configuration.md
canonical_url: https://docs.mulesoft.com/studio/hyperforce-configuration
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e11a9cfdf80135e276f9dd17132374fdc9a2f017b8d04e8d9b0246b7a76c8dbf
description: MuleSoft Documentation Site
products:
  - Studio
latest: true
---
---
product: Studio
---

# Configure Anypoint Studio to Use a Specific Control Plane Region

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Configure Anypoint Studio to point to a specific control plane region. This enables you to perform
tasks such as deploying to CloudHub, importing assets from Exchange, and importing API definitions
from Design Center.

## Configure Anypoint Studio to US or EU Clouds

Follow these steps to configure Anypoint Studio, for the US or EU Clouds:

1.  Go to **Anypoint Studio** > **Settings** > **Anypoint Studio** > **Anypoint Platform**.

2.  Under **Select your region**, select either **US** or **EU** from the dropdown menu.

3.  Select **Apply and Close**:

    ![EU cloud selected](/mulesoft/current/en-us/studio/_images/select-eu-cloud.png)

As a result, all Anypoint Platform tools embedded in Anypoint Studio display your Anypoint Platform
from the US or EU clouds.

## Configure Anypoint Studio to Other Clouds

Follow these steps to configure Anypoint Studio, for other clouds:

1.  Go to **Anypoint Studio** > **Settings** > **Anypoint Studio** > **Anypoint Platform**.

2.  Under **Control Plane Settings**, select **Use this control plane**.

3.  In **Control Plane URL**, enter the Anypoint Platform URL for the cloud to deploy your Mule app
    to:

    - Canada Cloud: `https://ca1.platform.mulesoft.com`

    - Brazil Cloud: `https://br1.platform.mulesoft.com`

    - Japan Cloud: `https://jp1.platform.mulesoft.com`

    - India Cloud: `https://in1.platform.mulesoft.com`

    - Australia Cloud: `https://au1.platform.mulesoft.com`

    - United Kingdom Cloud: `https://gb1.platform.mulesoft.com`

4.  Click **Apply and Close**.

    ![Canada Cloud platform URL in control plane URL field](/mulesoft/current/en-us/studio/_images/select-other-region.png)

## See Also

- [Salesforce Hyperforce Overview](https://docs.mulesoft.com/hyperforce/)
