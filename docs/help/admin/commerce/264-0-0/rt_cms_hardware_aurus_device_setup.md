---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e2d644c9081f18157c4ed01d1ef0eb1fa5a36d333191aa002644f265fb40484
title: Aurus Device Setup and Pairing to POS
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/rt_cms_hardware_aurus_device_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.rt_cms_hardware_aurus_device_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 962565121868535862afddf3fce3375b96b5067c73d949f721e0df3ba0a866ba
description: Connect the Aurus terminal and configure Aurus as a supported payment reader in Retail Cloud.
products:
  - Commerce
release: "264"
---
# Aurus Device Setup and Pairing to POS

Connect the Aurus terminal and configure Aurus as a supported payment reader in Retail Cloud.

The Point of Sale (POS) Platform supports Aurus Payment Gateway via the Link 2500 terminals. The Aurus team will preprovisione the terminals for a particular merchant before we try to pair

## Set up a Link 2500 Device

Set up your Link 2500 device for optimal connectivity with the Point of Sale (POS) app.

### Set up Wi-Fi in Link 2500

1. On Initializing screen, press “**3826**”. You can see that the Card Reader shows up with a red logo if you just turned it on, but wait a few seconds for it to turn to the next screen.
2. After reboot, the Card Reader shows the ‘**Payment**’ screen.![THe Payment screen on an Aurus device.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_aurus_link2500_wifi.png)
3. Press **F** for the menu and go to . **Control Panel > Terminal Settings > Comm Means > Wi-Fi**. ![A series of screenshots that show the path to navigate to the Wi-Fi status on an Aurus device.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_path_to_wifi_aurus.png)Use **F2** and **F3** to go up and down the menu. Use the green button to select an option.
4. You can use Scan Networks to connect to your network or use Status to check the status of the network connection.
5. Go back to the menu using the back yellow button, and select **Aurus Pay** to go back to the idle screen.

### Setting up Link2500 for IP Pairing

Within the Link 2500 device, change the parameters ECR IP and ECR URL to point to the IP address of the iOS device on which the SDK is running.

1. On UA's home screen key in 1957 (don't press enter) If the password prompt doesn’t show up, immediately, wait a second and key in the sequence again.
    1. Password = **125331**
2. From AurusPulse menu, go to **Edit Config** by pressing **F2** and **F3**.
3. Go to **ECRURL** and select the green confirm button.
4. Verify the IP address entered matches the iPad iP.
5. Follow similar steps to verify the value configured for ECRIP. The IP address here matches the iPad IP‌ address.
6. Follow similar steps to verify the value configured for ECR Port, 8030.
7. Press the red **X** on the Card Reader to exit the menu. This saves the configuration and reboots the Card Reader

### Setting up Link2500 for Bluetooth Pairing

1. On Initializing screen, Press “**3826**”. You can see that the Card Reader shows up with a red logo if you just turned it on, but wait a few seconds for it to turn to the next screen.
2. After reboot, the Card Reader shows the ‘Payment’ screen.
3. Press **F** for Menu and follow **Control Panel > Terminal Settings > Comm Means > Bluetooth > Switch On > Pair Phone > “Your device (LINK\_2500\_xxx) is currently visible to nearby devices**”
4. Tap **Link 2500 device** on iPad or iPhone to connect to the terminal. Follow any pairing instructions provided on the iPad or Card reader
5. To confirm, select **Paired Devices** on the card reader, and you’ll see your iPad or iPhone name. Similarly, you’ll find **LINK\_2500\_xxx** in “My Devices” section of Bluetooth.

## Connect Aurus Terminal to POS

Set up Aurus as a supported payment reader within the Point of Sale (POS) app.

### Point of Sale CMS Setup

1. Configure Aurus as a supported Payment Reader in **Mobile Config > Modules > Peripherals > Supported Card Readers For Store Associate Checkout > Aurus**.
2. You can also make Aurus the default payment reader in **Mobile Config > Modules > Peripherals > DefaultCardReader > Aurus**.
3. Set up the Payment Gateway Configuration for Aurus.
    1. Create one for Aurus if it doesn't exist in **CMS > Integrations > Payment Gateways**.
    2. Make sure to configure the URL Base, Secondary URL Base and Merchant Gateway ID.
4. Set up your Register to identify the Aurus terminal. Aurus doesn't support terminal discovery and the POS app knows ahead of time the terminal ID to pair to.
    1. Enter the Serial Number of the terminal you have in Navigate to your **Register > Card Reader > Serial Number** . This is the SID+REG found on the back of the aurus terminal you have. It’ll be eight digits. If it's only seven characters long, prefix it with a **0**.
    2. You can select **IP / BTLE** as the **Connection Type** in the same **Card Reader** section.

### POS App Flow with Aurus

Because the register knows which terminal to connect to, verify the terminal and iPad are on the same network. After you open the app and log in, the terminal connects automatically. The Aurus terminal has to be in a pairing state to make sure the pairing is complete.

**Pairing State** means the terminal is actively trying to connect with POS and is indicated by the "**Reconnecting Attempts (n) Please Wait...**" message on the terminal display. This indicates the number of attempts. The terminal tries nine times by default as soon as it is turned on and then goes into an idle state.![An Aurus terminal showing the Under Armour logo when you turn it on.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/retail/images/rt_cms_hardware_aurus_term_ua_logo.jpg)

**Idle State** requires the user to select the green button to reconnect.

The Card Reader displays the UA logo currently. Next are the different states it'll be in.

1. As soon as you boot up, the logo is red in color. This is just part of the boot-up sequence and it switches to black shortly.
2. The display has a black logo as long as it isn't connected to a POS app.
3. After you open the app and the pairing is complete, you’ll see the Card Reader switch to the red logo.
4. If the application is terminated or backgrounded, the logo switches to black (indicating it isn't paired with the POS app anymore).
5. If you open the application, and see that the logo is still black (even after the nine reconnect attempts as displayed on the screen), select the green button for it to immediately connect and switch to red logo (this only works if the POS app and card reader have previously been paired together).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-retail-264-0-0-production-enus/af2dd0c2-f92e-4fe6-bdcc-085aa7d51260/images/icon_note.png)

Note

If the app was launched and you went ahead to checkout page and realize the terminal is showing the black logo, you can always select the green button and the terminal auto connects.