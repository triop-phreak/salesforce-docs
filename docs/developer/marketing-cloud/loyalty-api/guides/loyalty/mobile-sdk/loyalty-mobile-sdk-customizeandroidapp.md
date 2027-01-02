---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f5e3e8ca6b2cb8fed70aa7b142cee296bfe56d21c5328b9d0022cfb8140b440
title: Customize the Android SDK
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/loyalty-mobile-sdk-customizeandroidapp.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-mobile-sdk-customizeandroidapp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a59acc41f1485e22958e8a70d2738f24bbc00d19225fa98afeb37f03a6a1a26b
products:
  - Loyalty Management
---

# Customize the Android SDK

After you build the Loyalty Management Mobile SDK for Android, you can customize the colors, fonts, and strings.

1.  Customize the colors.


    1.  With your Sample Apps project open in Android Studio, open the **MyNTORewards** | **src** | **main** | **java** | **com** | **salesforce** | **loyalty** | **mobile** | **myntorewards** | **ui** | **theme** | **Color.kt** file.

    2.  To add a color to the Android UI theme or as another app color, edit the `Color.kt` file.

        For example, to add blue as one of the app colors, open the `Color.kt` file, and under `//App Colors`, add the `val Blue = Color(0x0000FF33)` code.

    3.  Save the `Color.kt` file.

    4.  To add the new color in any of the component definitions, add an entry or replace an entry with the new color.

        For example, to replace the vibrant purple 40 color with blue, in any of the files, replace `color = VibrantPurple40` with `color = Blue`.

    5.  Clean and rebuild your project in Android Studio.

2.  Add a font to the Android UI theme.


    1.  With your Sample Apps project open in Android Studio, go to the **MyNTORewards** | **src** | **main** | **res** | **font** folder.

    2.  In the font folder, paste a .ttf file with the font script that you want to add.

    3.  Open the **MyNTORewards** | **src** | **main** | **java** | **com** | **salesforce** | **loyalty** | **mobile** | **myntorewards** | **ui** | **theme** | **Type.kt** file.

    4.  Edit the `Type.kt` file, and add the file that you added in the font folder.

        For example, to add Arial as one of the fonts, edit the `Type.kt` file to add the sample code:

        
        ```html
        
        val font_arial = FontFamily(
            Font(R.font.arial)
        )
        
        ```

    5.  Save the `Type.kt` file.

    6.  Add this font in any of the component definitions.

        For example, to replace the `sf_pro` font on the My Transactions page with Arial, replace `fontFamily = font_sf_pro` with `fontFamily = font_arial`.

    7.  Clean and rebuild your project in Android Studio.

3.  Customize the UI labels or strings used in your Sample App.


    1.  Open the **MyNTORewards** | **src** | **main** | **res** | **values** | **strings.xml** file.

    2.  Edit any text included in the `<string>` tag.

        For example, to change the text Membership Number to Membership ID, replace all the strings that contain Membership Number with Membership ID.

    3.  Save the `strings.xml` file.

    4.  Clean and rebuild your project in Android Studio.

4.  To replace an image, go to **MyNTORewards** | **src** | **main** | **res** | **drawable**, and replace the image.


