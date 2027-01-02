---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 03fd361719d1e884d030091d9d524625fbd77c6a7dca229628f7fe6d49a711b7
title: Creating VPN Connections
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/cloudhub-2/ps-create-configure-vpn.md
canonical_url: https://docs.mulesoft.com/cloudhub-2/ps-create-configure-vpn
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 63939127fd4b241267e621656e415782b3b1f21877ec492cb6bf1bbe64da3a12
description: MuleSoft Documentation Site
products:
  - CloudHub 2.0
latest: true
---
---
product: CloudHub 2.0
---

# Creating VPN Connections

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

To connect your private network to an external network using a VPN, create the VPN connection on the
**Network** tab.

If you have an existing Anypoint VPN, change the remote IP to repurpose the VPN for use with
CloudHub 2.0. For more information, see the [Anypoint VPN documentation](https://docs.mulesoft.com/cloudhub/vpn-about).

> [!NOTE] After you create a VPN, you can’t change any of the VPN settings, except the static IP
> prefixes for static routing.

## Before You Begin

Before creating a VPN connection,
[create the private network](https://docs.mulesoft.com/cloudhub-2/ps-create-configure#create-private-network).

## Create a VPN

1.  From Anypoint Platform, select **Runtime Manager** > **Private Spaces**.

2.  Click the name of the private space to manage.

3.  On the **Network** tab, in the **Connections** section, **Create Connection**.

4.  On the **Create Connection** page, select **VPN**, enter the
    [name](https://docs.mulesoft.com/cloudhub-2/ps-gather-setup-info#vpn-name) in the **Connection Name** field, and click **Next**.

    Connection names can contain up to 60 alphanumeric characters (a-z, A-Z, 0-9), spaces, and
    hyphens (-). Runtime Manager supports Unicode characters in connection names.

5.  On the **Create VPN Connection** page, enter the
    [remote IP address](https://docs.mulesoft.com/cloudhub-2/ps-gather-setup-info#remote-ip-address) (a single, static IP address) for
    your VPN endpoint.

6.  Select the routing type:

    [Dynamic (BGP)](https://docs.mulesoft.com/cloudhub-2/ps-gather-setup-info#dynamic-vpn-routing)

    Select this option if your device supports Border Gateway Protocol (BGP). BGP supports automatic
    failover for redundant connections.

    1.  In the **Local ASN** field, enter a [local private ASN](https://docs.mulesoft.com/cloudhub-2/ps-gather-setup-info#local-asn) that
        isn’t already assigned to your network.

        If you have already created a VPN in this private space, the **Create VPN Connection** page
        doesn’t display the **Local ASN** field.

    2.  In the **Remote ASN** field, enter a [remote private ASN](https://docs.mulesoft.com/cloudhub-2/ps-gather-setup-info#remote-asn).

    [Static](https://docs.mulesoft.com/cloudhub-2/ps-gather-setup-info#static-vpn-routing)

    Select this option if your device doesn’t support BGP.

    1.  In the **Local ASN** field, enter a [local private ASN](https://docs.mulesoft.com/cloudhub-2/ps-gather-setup-info#local-asn) that
        isn’t already assigned to your network.

        Although the local ASN isn’t used for static routing, you must specify this value when you
        create the first VPN because it is required for any future VPN connections using BGP for
        this private space.

    2.  In the **Static Routes** field, specify the (comma-separated)
        [static IP prefixes](https://docs.mulesoft.com/cloudhub-2/ps-gather-setup-info#static-ip-prefixes) in CIDR notation.

        Click **Show Existing Routes for this Network** to view the existing routes for the private
        network.

        > [!NOTE] You cannot use/have an overlap with the following
        > [reserved CIDR blocks](https://docs.mulesoft.com/cloudhub-2/ps-gather-setup-info#cidr-block) for static routes

7.  If you want to customize the tunnel configuration, expand **Advanced Options**:

    1.  Select [**Automatic Tunnel Initiation**](https://docs.mulesoft.com/cloudhub-2/ps-gather-setup-info#auto-tunnel-initiation) to
        specify that the VPN starts up automatically.

        If you deselect this option, you must generate traffic from the customer gateway to
        establish VPN tunnels.

        If you have already created a VPN in this private space, this option isn’t available.

    2.  Select the tunnel configuration:

        - **Automatic**

          Select this option to use the default tunnel configuration.

        - **Custom**

          Select this option to customize:

          - [IP ranges](https://docs.mulesoft.com/cloudhub-2/ps-gather-setup-info#inside-ip-cidrs) (in CIDR format) for the internal
            address of each VPN tunnel.

          - [Pre-shared keys](https://docs.mulesoft.com/cloudhub-2/ps-gather-setup-info#preshared-keys) (PSKs) for each VPN tunnel.

          > [!NOTE] You must specify values for all four fields.

8.  Click **Create VPN**.

    The VPN can take up to 15 minutes to create.

    Once created, you can [connect the VPN to your corporate network](#connect-vpn) or you can click
    **Close** and complete this step later.

While the VPN is created, you can [create a redundant VPN](#create-redundant-vpn).

If the VPN creation fails, click **Create VPN** to try again. .
[Test the connection](#test-connection) from your private space to the VPN.

## Connect a VPN to Your Corporate Network

After the VPN creation completes successfully, the tunnel status is **Down** until you connect the
VPN to your corporate network.

To connect the VPN to your corporate network, you or your network administrator must configure your
gateway device outside of Anypoint Platform.

To facilitate this configuration, you provide information about your gateway device, which Anypoint
Platform uses to generate a connection guide to use to configure your device.

After the VPN connection creation completes, the **Create VPN Connection** window displays the
**Connect VPN** step. You can also display this page from the **Network** tab by clicking **View
Connection Guide** or clicking the VPN menu (**…​**) and selecting **Connection Guide**.

1.  Select options from the drop-down lists:

    - **Device vendor**

    - **Device platform**

    - **Device software**

    See [Supported Gateway Devices](https://docs.mulesoft.com/cloudhub-2/ps-gather-setup-info#supported-gateway-devices).

2.  Click **Download Connection Guide**.

    The connection guide, in `.txt` format, downloads to your local system.

3.  Give the connection guide to your network administrator to use to configure your gateway device.

    For information, see
    [Your customer gateway device](https://docs.aws.amazon.com/vpn/latest/s2svpn/your-cgw.html) in
    the AWS VPN documentation.

## Create a Redundant VPN

If only one VPN has been configured, the **Network** tab displays an option to create a redundant
VPN.

MuleSoft strongly recommends that you create a redundant VPN. For information, see
[VPN High Availability](https://docs.mulesoft.com/cloudhub-2/ps-vpn-about#vpn-ha).

Redundant VPNs inherit some settings from the initial VPN configuration automatically.

> [!IMPORTANT] After you create a redundant VPN, you can’t change any of the settings.

1.  From Anypoint Platform, select **Runtime Manager** > **Private Spaces**.

2.  Click the name of the private space to manage.

3.  On the **Network** tab, click **Create Redundant VPN**.

4.  On the **Create Redundant VPN Connection** page, complete the fields, based on the routing type
    of the initial VPN:

    Dynamic (BGP)

    1.  In the **Remote IP** field, enter the public IP address (a single, static IP address that
        isn’t used by other VPNs) of your VPN endpoint.

    2.  In the **Remote ASN** field, enter a private ASN.

        By default, **Remote ASN** contains the value from the first VPN, but you can change this
        value.

    Static

    In the **Remote IP** field, enter the public IP address (a single, static IP address that isn’t
    used by other VPNs) of your VPN endpoint.

    Because you have already created a VPN in this private space, the **Create Redundant VPN
    Connection** page doesn’t display the **Local ASN** field.

5.  If you want to customize the tunnel configuration, expand **Advanced Options** and specify:

    - The IP ranges (in CIDR format) for the internal address of each VPN tunnel.

    - The PSKs for each VPN tunnel.

    > [!NOTE] The redundant VPN uses the tunnel initiation option specified for the initial VPN.

    Any tunnel configuration values that you don’t customize are set to the default.

6.  Click **Create VPN**.

The redundant VPN can take up to 15 minutes to create.

If the redundant VPN creation fails, click **Create Redundant VPN** to try again.

## Test the Connection to Your Private Space

After you create the VPN, test the connectivity from CloudHub 2.0 to your networks. To test the
connection, use the Network Tools application.

For download and usage information about the Network Tools application, see
[How To Use Network Tools Application](https://help.salesforce.com/s/articleView?id=001115029&type=1).

## See Also

- [Gathering Required Setup Information](https://docs.mulesoft.com/cloudhub-2/ps-gather-setup-info)

- [Anypoint Virtual Private Network](https://docs.mulesoft.com/cloudhub-2/ps-vpn-about)
