---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3b41aaf06aa8288aacba3ab35d49147d182d2efdb759c0c352ab2c201aeb58c
title: Referral Customization for iOS
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/referral-marketing-sdk/ios/referral-marketing-sdk-ios-customization.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/referral-marketing-sdk-ios-customization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5f9ac216b02ced45257e29f98e2f2424deacb4ff4c6e1a72a76cbff43b05877a
products:
  - Marketing
---

# Referral Customization for iOS

After you build the Referral Mobile SDK for iOS, you can customize the referral UI components, and modify the referral-related configuration in the MyNTORewards sample app.

## UI Customization

The referral UI components are available in `LoyaltyMobileSDK-iOS/SampleApps/MyNTORewards/MyNTORewards/Referral/Views`.

For example, to include Gmail as one of the options to share a referral code:

-   Add the new Gmail icon in the `LoyaltyMobileSDK-iOS/SampleApps/MyNTORewards/MyNTORewards/Assets.xcassets` folder.
-   Open the `LoyaltyMobileSDK-iOS/SampleApps/MyNTORewards/MyNTORewards/Referral/Views/ReferAFriendView.swift` file in Xcode, and add the new icon ID to the list of icon IDs.


```nolang
HStack("spacing":15){
   "Button"{
      "showShareSheet.toggle()"
   }"label":{
      "Image(""ic-fb"")"
   }".sheet(isPresented":"$showShareSheet)"{
      "ActivityViewController(activityItems":[
         "shareText"
      ]")"
   }"Button"{
      "showShareSheet.toggle()"
   }"label":{
      "Image(""ic-ig"")"
   }".sheet(isPresented":"$showShareSheet)"{
      "ActivityViewController(activityItems":[
         "shareText"
      ]")"
   }"Button"{
      "shareToWhatsApp(text":"shareText)"
   }"label":{
      "Image(""ic-whatsapp"")"
   }"Button"{
      "shareToTwitter(text":"shareText)"
   }"label":{
      "Image(""ic-twitter"")"
   }"Button"{
      "shareToGmail(text":"shareText)"
   }"label":{
      "Image(""ic-gmail"")"
   }"Button"{
      "showShareSheet.toggle()"
   }"label":{
      "Image(""ic-share"")"
   }
```

## Settings Customization

You can modify the referral program details in the `LoyaltyMobileSDK-iOS/SampleApps/SampleApps/MyNTORewards/MyNTORewards/AppSettings.swift` file.

Here are all the properties you can modify.


```nolang
// Referral settings
static let referralProgramName = loyaltyProgramName
// Configure the referral promotion details below, where a user can enroll and refer from the My Referrals screen
static let promotionCode = "TEMPRP7"
static let referralDateFormat = "yyyy-MM-dd'T'HH:mm:ss"
static let referralDateFormatWithoutTime = "yyyy-MM-dd"
/* Provided an example link here instead of the actual Terms and Conditions link.
Replace with valid terms and conditions link while using the feature */
static let referralTermsLink = "https://www.google.com"

```

-   `promotionCode`: The default promotion code.
-   `referralDateFormat` and `referralDateFormatWithoutTime`: The referral activity date format with and without time.
-   `referralProgramName`: The default referral program name.
-   `referralTermsLink`: An external Terms and Conditions link.

For a complete walkthrough of the referral feature in the MyNTORewards app, see [Walkthrough of the Sample App](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/mobile_sdk_experience_sampleapp.htm).

**note:** An advocate can refer a friend only once. When an advocate makes repeated attempts to refer a friend, you can show a custom message based on your company’s branding.

