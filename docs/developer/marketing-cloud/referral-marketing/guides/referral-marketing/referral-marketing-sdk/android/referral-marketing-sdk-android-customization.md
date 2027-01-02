---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f94ba9206dbc55c16e722818e030fc95840c652542001e933d6bdf8330976799
title: Referral Customization for Android
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/referral-marketing/guides/referral-marketing/referral-marketing-sdk/android/referral-marketing-sdk-android-customization.md
canonical_url: https://developer.salesforce.com/docs/marketing/referral-marketing/guide/referral-marketing-sdk-android-customization.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8266477aea70006f552f283a25060a6501f0decc44495aac491fa293f31e392f
products:
  - Marketing
---

# Referral Customization for Android

After you build the Referral Mobile SDK for Android, you can customize the referral UI components, and modify the referral-related configuration in the MyNTORewards sample app.

## UI Customization

The referral UI components are available in the `/LoyaltyMobileSDK-Android/SampleApps/MyNTORewards/src/main/java/com/salesforce/loyalty/mobile/myntorewards/views/components` package.

For example, to include the Gmail icon as one of the sharing options in the app:

-   Add the new Gmail icon in the `LoyaltyMobileSDK-Android/SampleApps/MyNTORewards/src/main/res/drawable` folder.
-   Open the `LoyaltyMobileSDK-Android/SampleApps/MyNTORewards/src/main/java/com/salesforce/loyalty/mobile/myntorewards/utilities/ShareType.kt` file in Android Studio, and add an entry for Gmail that contains the new icon ID, the Gmail package name, and the `INTENT_TYPE_MAIL` constant inside the ShareType enum class.


```nolang
* This class holds the all possible social media sharing options
 * To customise the social media icons, change the iconIds configured below
 * To add new sharing option, add below with iconId, packageName and Intent share type
 */
enum class ShareType(@DrawableRes val iconId: Int, val packageName: String?, val intentShareType: String? = ShareType.INTENT_TYPE_TEXT) {
    FACEBOOK(R.drawable.ic_facebook, ShareType.FACEBOOK_APP_PACKAGE, ShareType.INTENT_TYPE_IMAGE),
    INSTAGRAM(R.drawable.ic_instagram, ShareType.INSTAGRAM_APP_PACKAGE),
    WHATSAPP(R.drawable.ic_whatsapp, ShareType.WHATSAPP_APP_PACKAGE),
    TWITTER(R.drawable.ic_twitter, ShareType.TWITTER_APP_PACKAGE),
    GMAIL(R.drawable.ic_gmail, ShareType.GMAIL_APP_PACKAGE, ShareType.INTENT_TYPE_MAIL),
    SHARE_OTHERS(R.drawable.ic_share, null); // Package name is null as its generic sharing option

    companion object {
        const val INTENT_TYPE_TEXT = "text/plain"
        const val INTENT_TYPE_IMAGE = "image/*"
        const val INTENT_TYPE_MAIL = "message/rfc822"
        const val FACEBOOK_APP_PACKAGE = "com.facebook.katana"
        const val WHATSAPP_APP_PACKAGE = "com.whatsapp"
        const val INSTAGRAM_APP_PACKAGE = "com.instagram.android"
        const val TWITTER_APP_PACKAGE = "com.twitter.android"
        const val GMAIL_APP_PACKAGE = "com.google.android.gm"
    }
}
```

## Settings Customization

You can modify the referral program details in the `LoyaltyMobileSDK-Android/SampleApps/MyNTORewards/src/main/java/com/salesforce/loyalty/mobile/myntorewards/referrals/ReferralConfig.kt` file.

Here are all the properties you can modify.


```nolang
/**
 * Referral configuration class
 */
object ReferralConfig {
    // Referral Program Name
    const val REFERRAL_PROGRAM_NAME = "NTO Insider"
    // Configure Referral Promotion Details below, where user can also able to enroll and refer from My Referrals screen
    const val REFERRAL_DEFAULT_PROMOTION_CODE = "TEMPRP7"
    const val REFERRAL_DEFAULT_PROMOTION_ID = "0c81Q0000004UL4QAM"
    // Referral duration - By default, showing the last 90days of referrals info
    const val REFERRAL_DURATION = 90
    /* Provided random link here instead of actual Terms and Conditions link.
    Replace with valid terms and conditions link while using the feature */
    const val REFERRAL_TANDC_LINK = "https://www.google.co.in/"
}
```

-   `REFERRAL_DEFAULT_PROMOTION_CODE` and `REFERRAL_DEFAULT_PROMOTION_ID`: The default promotion code and ID.
-   `REFERRAL_DURATION`: The period in days for which the referral details are to be displayed. By default, the sample app shows the referral information of the last 90 days.
-   `REFERRAL_PROGRAM_NAME`: The default referral program name.
-   `REFERRAL_TANDC_LINK`: An external Terms and Conditions link.

For a complete walkthrough of the referral feature in the MyNTORewards app, see [Walkthrough of the Sample App](https://developer.salesforce.com/docs/atlas.en-us.loyalty.meta/loyalty/mobile_sdk_experience_sampleapp.htm).

**note:** An advocate can refer a friend only once. When an advocate makes repeated attempts to refer a friend, you can show a custom message based on your company’s branding.

