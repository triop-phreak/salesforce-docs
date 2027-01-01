---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa2c5b764bf037a000a292d06809cd9171f86b4f7d4e63fcb6bcd7a359a4dba1
title: Choose a POS Register Approval Mode and Activation Method
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_settings_pos_register_approval_mode.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_pos_register_approval_mode.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e095cab33edd837014a33572f20472e68ceea4cab46cf62134bec44da105e3ac
description: Use Pre-Provisioned Mode for production iOS POS registers. Compare approval modes, merchant-level and store-level QR codes, and manual or automatic remote activation to match your deployment.
products:
  - Commerce
release: "264"
---
# Choose a POS Register Approval Mode and Activation Method

Use Pre-Provisioned Mode for production iOS POS registers. Compare approval modes, merchant-level and store-level QR codes, and manual or automatic remote activation to match your deployment.

For iOS production registers, use Pre-Provisioned Mode. Choose manual installation binding when an admin associates a known installation with a register. Choose store-level QR remote registration when installers enroll devices against register records that you created in advance.

For quick setup in a controlled sales demonstration or Apple App Review, Self-Registered Mode can remove the need to provision each installation first.

## Make Three Separate Choices

Setting up an iOS POS register involves three independent choices. Each choice affects a different part of setup.

 
| Choice | What it determines |
| --- | --- |
| Approval mode | Whether the installation requires prior provisioning or can use self-registration. |
| Merchant-level or store-level activation QR code | Whether the app receives merchant or environment activation information, or also enters the store-specific remote-registration workflow. |
| Automatic or manual remote activation | Whether a remotely enrolled register can become active automatically or must wait for admin activation. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note Remote registration is a setup method for pre-created register records. It's different from Self-Registered Mode.

## Choose the Approval Mode

**Pre-Provisioned Mode:** Choose this for production stores, including permanent checkouts, store openings, seasonal deployments, and replacement devices. Admins prepare register records and configure the applicable store and associate restrictions. Peripheral enforcement isn't strict in iOS.

**Self-Registered Mode:** Choose this for an authorized sales demonstration or Apple App Review setup that needs quick registration. The installation can register without the same prior provisioning checks. Don't choose Self-Registered Mode for ordinary production deployments just because registration is faster.

Register approval doesn't replace associate sign-in or associate permissions. Entering a Register ID doesn't establish that an admin has approved the installation.

## Choose the Activation QR Code

Use a merchant-level QR code for manual installation binding and quick setup. Use a store-level QR code for remote registration of registers that you created in advance.

  
| QR code | Choose it when | What happens next |
| --- | --- | --- |
| Merchant-level | IT binds the installation manually, or you're preparing an approved quick-setup demonstration or review configuration. | The app initializes the merchant and environment. Continue with the registration process that your admin configured. |
| Store-level | You know the destination store and created its remote-registration records in advance. | The iOS app retrieves that store's available remote-pending registers. Select the intended register, and then complete enrollment and activation. |

A merchant-level code doesn't mean Self-Registered Mode, and a store-level code doesn't set the approval mode. Select the approval mode separately in CMS.

A store-level code isn't a unique code for one physical device. It identifies the store's setup workflow. Select the correct pending register. Don't treat the code as evidence that the device has been approved. Protect both types of QR code. Store-specific setup information doesn't make a code safe to distribute publicly.

## Choose the Remote Activation Policy

**Recommended for production:** Leave **Automatically Set Register to Active on Remote Activation** off. After enrollment, an admin verifies the device, store, and Register ID, and then activates the register in CMS.

Enable automatic activation only when your organization deliberately permits activation during enrollment and controls who can access and complete the setup. This option removes the separate admin activation step.

## Examples and User Stories

The following examples show which combination of approval mode, QR code, and activation method fits common deployment scenarios.

  
| User story | Use | Expected result |
| --- | --- | --- |
| As a sales engineer, prepare a demonstration without provisioning each installation. | Self-Registered with a merchant-level QR code for the approved demonstration configuration. | The presenter follows a short registration flow with assigned demonstration IDs and approved demonstration access. |
| As an app submission owner, let an authorized Apple reviewer complete setup quickly. | Self-Registered with a merchant-level QR code for the approved review configuration. | The reviewer can complete setup without waiting for per-installation provisioning. |
| As retail IT, approve the installation used at a permanent checkout. | Pre-Provisioned with a merchant-level QR code and manual installation binding. | The admin binds the known Installation ID to the intended store and register. |
| As a deployment lead, prepare many register records before devices arrive at a store. | Pre-Provisioned with a store-level QR code and remote registration. | Installers select the assigned pending records. Admins verify and activate them after enrollment. |
| As a store-opening lead, let authorized installers finish setup without a second CMS action. | Pre-Provisioned with a store-level QR code and explicitly approved automatic activation. | Enrollment can activate the prepared register immediately. |
| As a technician, replace a production checkout quickly. | A prepared Pre-Provisioned replacement process, using manual binding or remote registration. | The replacement is approved without relaxing the deployment's approval mode. |

## Next Steps

Configure the mode in [Registers CMS Configuration and Setup](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_pos_registers_cms_configuration_and_setup.htm&release=264.0.0&type=5 "Configure register approval and register identifiers in CMS before you set up iOS Point of Sale (POS) devices. For production registers, select Pre-Provisioned Mode and prepare the required register records."), and then follow [Activate and Register an iOS POS Device](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_activate_register_ios_pos_device.htm&release=264.0.0&type=5 "Register an iOS Point of Sale (POS) device by using manual installation binding or store QR remote registration for production, or quick setup for sales demonstrations and Apple App Review. Each procedure assigns tasks to an admin and an installer."). For messages that appear during setup, see [POS Registers End-User Documentation](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_pos_registers_end_user_documentation.htm&release=264.0.0&type=5 "Resolve the messages that the iOS Point of Sale (POS) app shows when you register a device, wait for register activation, or connect a peripheral. Your Salesforce admin chooses the approval mode and assigns the store and Register ID.").