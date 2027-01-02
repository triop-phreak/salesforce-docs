---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 373ad170eb654525c634b2df19bf6ff496e2266b0fdd6823c74dfa73c5a600df
title: Customize the iOS SDK
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/mobile-sdk/loyalty-mobile-sdk-customizeiosapp.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/loyalty-mobile-sdk-customizeiosapp.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf58f489f76a03dd1debba2b72b42dd485c604690e2bbe2fe7be7cba6955da2e
products:
  - Loyalty Management
---

# Customize the iOS SDK

After you build the Loyalty Management Mobile SDK for iOS, you can customize the colors and fonts to suit your requirements. You can also replace the existing images and logos included in the SDK for the sample app.

1.  Customize the colors.


    1.  With your Sample Apps project open in Xcode, select **MyNTORewards** | **MyNTORewards** | **Assets** | **Colors**.

    2.  To modify an existing colorset, click **Any Appearance**, and under Color, edit the Hex value.

    3.  To add the dark color, click **Dark**, and from Content, select a color.

    4.  To add a color theme, open the **MyNTORewards** | **MyNTORewards** | **Misc** | **Color** file, and add a color theme to the sample code.

        For example, to add blue color to the theme, use this code:

        
        ```html
        struct ColorTheme {let blue = Color("BlueColor")}
        ```

    5.  To use a color in the app, use these sample codes as view or within view modifier:

        
        ```html
        
        ZStack {
               Color.theme.[color]
        }
        
        ```

        Or `background(Color.theme.[color])`

        For example, to add Blue color to the theme, use this code as view or within view modifier:

        
        ```html
        ZStack {
               Color.theme.blue
        }
        
        ```

        Or `background(Color.theme.blue)`

2.  Add your font to the iOS app.


    1.  [Add your font to the Xcode project.](https://sarunw.com/posts/swiftui-custom-font/)

    2.  Add your font to the **MyNTORewards** | **MyNTORewards** | **Info.plist** file.

3.  Use the font that you added in the app.


    1.  With your Sample Apps project open in Xcode, select **MyNTORewards** | **MyNTORewards** | **UICompnents** | **FontStyles.swift** file.

    2.  Edit the file and add the location where you want to use the font. For example, to customize a footer text, use this sample code:

        
        ```html
        static var footerText: Font {
                                    return Font.custom("SFPro-Regular", size: 16)
        }
        
        ```

    3.  In the Text view, call the font style as a new modifier with the sample code:

        
        ```html
        Text("Footer")
                                    .font(.footerText)
        
        ```

    4.  Save your changes.

4.  To replace an image, go to **MyNTORewards** | **MyNTORewards** | **Assets** | **Images**. For example, to replace a logo, go to the**MyNTORewards** | **MyNTORewards** | **Assets** | **Icons**folder, and modify the logo file.


