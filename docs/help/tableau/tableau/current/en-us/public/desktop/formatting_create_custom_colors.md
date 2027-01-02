---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6f707e50c4f1fc0bf6ac6a1ff454395abe49d6b627c6ef08192856f2451e83f8
title: Create Custom Color Palettes
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/public/desktop/formatting_create_custom_colors.md
canonical_url: https://help.tableau.com/current/public/desktop/en-us/formatting_create_custom_colors.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 80f0f507f9a5d95f6c393988edc826b7167755d11dd737c5df03e3e88eb36c85
description: Create and use custom color palettes in Tableau for branding and visualization.
products:
  - Tableau Desktop
---
[Skip to main content](#main-content)

# Create Custom Color Palettes

Tableau Desktop comes installed with many predesigned color palettes that are effective for visualizing data. You also have the option to create and use your own custom color palettes, which can be useful for branding purposes.

In Tableau version 2025.3 or later, you can create a custom color palette directly in the flow of your work in Tableau Desktop. In earlier versions of Tableau Desktop, you can create a custom color palette by modifying the preferences.tps file that comes installed with your version of Tableau.

In Tableau version 2026.1 or later, users on Tableau Agent-enabled sites can generate custom color palettes using natural language descriptions. For example, you can ask Tableau Agent to create a palette based on a specific theme, such as "sunrise."

Tableau offers three types of color palettes:

Categorical: For discrete fields without inherent order (for example, product names and categories), assigning a unique color to each item.

Diverging: For continuous fields, uses two contrasting colors that radiate from a neutral midpoint (for example, white or light gray) to display quantitative data with positive and negative values, or deviations from a baseline. Color intensity signifies magnitude.

Sequential: For continuous fields, uses a single color with varying intensity to represent a range of quantitative values, ideal for data with a natural progression (for example, low to high, all positive or all negative).

## Create a custom color palette directly in a Tableau workbook (Tableau version 2025.3 and later)

In Tableau Desktop, custom color palettes can be created in a couple of ways. The most frequently used methods are through the Color encoding box on the Marks card or through the Format workbook menu, accessed through the toolbar.

### Access custom color palettes through Color on the Marks card

On a Tableau worksheet, drag and drop a field onto Color on the Marks card.

Select Color on the Marks card.

Select Edit Colors...  
![Edit Colors option from the Marks card.](/tableau/current/en-us/public/desktop/en-us/Img/CustomColor_EditColors.png)  

In the Edit Colors dialog, expand the color palette dropdown, scroll to the bottom, and select Create Custom Palette.

#### Generate a custom color palette with Tableau Agent (Tableau version 2026.1 and later)

If your site is Tableau Agent-enabled, you can generate custom color palettes using natural language prompts.

To learn more about connecting your site with Tableau Agent, see [Build Views and Explore Data with Tableau Agent.](https://help.tableau.com/current/pro/desktop/en-us/desktop_einstein.htm#get-started-with-tableau-agent)

1. Follow the steps to create a custom palette.

1. In the Create Custom Palette dialog, select Auto Generate.
2. Describe the palette you'd like to add using natural language. For example, "Sunrise over the mountain."
3. Select Generate Palette.

Tableau automatically generates color swatches based on the palette's description. You can reorder swatches by dragging and dropping them, or remove a swatch from the palette by hovering over it and clicking the "X" icon that appears. Repeat the process described in steps 2 through 4 to append new swatches to the existing set.

1. When you've finished generating swatches, select Add Swatches.  
      
    ![The Auto Generate Swatches dialog in the Create Custom Palette workflow.](/tableau/current/en-us/public/desktop/en-us/Img/formatting_colorpalette_AI.png)
2. Name the custom color palette.
3. Press Save.

##### Tips for generating color palettes with Tableau Agent

To get the best results when prompting the Tableau Agent for custom color palettes, follow these guidelines:

- **Be specific and descriptive:** Instead of a single word, use a detailed theme or color scheme in your prompt to provide the agent with more context.
- **Focus on visual language**: Ensure your request uses language directly relevant to color and avoids vague descriptions.
- **Watch the character limit:** Prompts are limited to a maximum of 1,024 characters.
- **Verify access**: The Tableau Agent feature is only available on agent-enabled sites when you are signed in. If you encounter an access error, contact your administrator to confirm the feature is active for your site and that you are logged in correctly.

**Important review note:** Always review AI-generated palettes before adding them. These palettes may not automatically adhere to accessibility standards, color contrast requirements, or specific trademark guidelines. Ensure the swatches meet your branding and visibility needs.

#### Create a categorical custom color palette

A categorical color palette offers several distinct colors that can be assigned to discrete dimensions. For instance, when a discrete dimension such as Region is placed on the Color card, Tableau applies a categorical color legend.  
![Create custom palette dialog for a categorical color palette.](/tableau/current/en-us/public/desktop/en-us/Img/CustomColor_CreateCategorical.png)  

1. Name the custom color palette.
2. Choose if you want to create a palette based on a preloaded palette or none.
3. Select Paste Swatches to enter multiple hex codes or RGB values or select Add Swatch to add colors individually.

From the Add Swatch dialog, you can:

- Select colors from the Dark or Light Palettes
- Enter a hex code
- Select the plus sign to add colors from the system's color picker  
      
    ![Add a color dialog that opens when you select add swatch.](/tableau/current/en-us/public/desktop/en-us/Img/CustomColor_AddColorSwatch.png)

From the color picker dialog, you can:

- Enter a hex code
- Enter Red/Green/Blue (RBG) and Hue/Saturation/Value (HSV) values
- Select a color from the color picker spectrum  
    ![](/tableau/current/en-us/public/desktop/en-us/Img/CustomColor_ColorPicker.png)

1. Select OK.
2. Continue adding swatches until you have built your custom color palette and save your work.

When you navigate to the color encoding box on the Marks card, you can assign colors from your custom color palette to fields on your visualization.

#### Create a sequential custom color palette

A sequential palette shows a single color, varying in intensity. You must specify at least the two end colors in the sequential color range. Tableau extrapolates the shades in between.  
  
![Create custom palette dialog for a sequential palette.](/tableau/current/en-us/public/desktop/en-us/Img/CustomColor_CreateSequential.png)

1. Name the custom color palette.
2. Choose if you want to create a palette based on a preloaded palette or none.
3. Enter a hex code (without the # sign) in the hex code field, select an empty swatch to use the color picker, or select Paste Swatches to enter multiple hex codes or RGB values.

#### Create a diverging custom color palette

A diverging palette combines two sequential palettes, sharing a central color but varying at their extremes. This palette type employs color intensity (lightness or darkness) to indicate numerical magnitude, while the specific hue (such as orange or blue) denotes the value's range. Diverging palettes are frequently used to illustrate differences between positive and negative values.  
  
![Create custom palette dialog for a diverging color palette.](/tableau/current/en-us/public/desktop/en-us/Img/CustomColor_CreateDiverging.png)

1. Name the custom color palette.
2. Choose if you want to create a custom palette based on a preloaded palette or none.
3. Enter a hex code (without the # sign) in the hex code field, select an empty swatch to use the color picker, or select Paste Swatches to enter multiple hex codes or RGB values.

#### Paste swatches

Paste in several hex codes or RGB values, separated by commas, to add several swatches at a time.  
  
![](/tableau/current/en-us/public/desktop/en-us/Img/CustomColor_ImportSwatches.png)

### Access custom color palettes through the format menu

1. On the Format menu, select Workbook.
2. The Format Workbook pane replaces the Data pane on the left and provides a series of dropdown lists where you can change the fonts, line style, and color palettes in a workbook.
3. Scroll to Color Palettes and expand the menu next to the color palette type you'd like to add: Categorical, Diverging, or Sequential.  
      
    ![](/tableau/current/en-us/public/desktop/en-us/Img/CustomColor_ColorPalettes.png)
4. Scroll through all the available color palettes to the bottom and select Create Custom Palette.

### Delete or modify a custom color palette

1. On a Tableau worksheet, select Color on the Marks card.
2. Select Edit Colors...
3. In the Edit Colors dialog, expand the color palette dropdown and select the palette you'd like to delete or modify.
4. For a categorical palette, select the pencil icon to modify the palette, or select the trash can icon to delete the palette.  
    For a diverging or sequential palette, expand the menu to the right of the selected palette and then select Edit Custom Palette or Delete Palette.  
      
    ![Edit colors dialog magnified to show edit and delete functions for a categorical color palette.](/tableau/current/en-us/public/desktop/en-us/Img/CustomColor_Categorical.png)  
      
    ![Edit Colors dialog for a qualitative palette with options to modify or delete a custom palette.](/tableau/current/en-us/public/desktop/en-us/Img/CustomColor_quantitative.png)

> [!WARNING]
> 
> **Caution**: You can't restore a deleted custom color palette. They are stored in the preferences file for Tableau. If you delete a custom color palette within Tableau Desktop, it is also deleted from the preferences file.

1. In the Edit Custom Palette dialog, you can change a color by selecting a swatch. To remove a color from the palette, select the X that appears when hovering over it.  
      
    ![Ability to delete a swatch from a custom color palette.](/tableau/current/en-us/public/desktop/en-us/Img/CustomColor_AddSwatch.png)

## Create a custom color palette by modifying the preferences file (Tableau Desktop 2025.2 and earlier)

In Tableau Desktop 2025.2 and earlier versions, you can create and use your own custom color palettes by modifying the Preferences.tps file that comes with Tableau.

When you modify Preferences.tps to add colors, use the standard HTML format for the new colors (hex code #RRGGBB or Red Green Blue format). When you save the workbook and restart Tableau Desktop, the color palette names you added to Preferences.tps appear in the Select Color Palette drop down list (Edit Color dialog). You can use a custom palette like you would any other.

### About the preferences file

You can add as many custom palettes as you like to your Preferences.tps file, each with as many colors as you want. Although there isn’t a limit to how many colors can be added to each custom palette, the Edit colors dialog box only shows 20 colors. If you need to manually assign more than 20 colors to data items, you may want to create several custom palettes with 20 or fewer colors in each palette.

When you modify Preferences.tps to add colors, use the standard HTML format for the new colors (hex code #RRGGBB or Red Green Blue format). When you save the workbook and restart Tableau Desktop, the color palette names you added to Preferences.tps appear in the Select Color Palette drop-down list (Edit Color dialog). You can use a custom palette like you would any other.

**Note**: When you edit your Preferences.tps file, be sure to use straight quotation marks (`' '` or `" "`) to delimit the palette name and type, not curly quotation marks (“ ” or ‘ ’).

### Edit the preferences file

The Preferences.tps file is located in the My Tableau Repository folder that is created when you install Tableau Desktop, likely located in Documents. The preferences file is a basic XML file that you can open in a text editor to modify. An unedited preferences file looks like this:

![Preferences menu in Notepad with basic navigation options.](/tableau/current/en-us/public/desktop/en-us/Img/custom_color4.png)

**To edit your preferences file:**

1. Go to the My Tableau Repository folder in your Documents directory, and open the **Preferences.tps** file with a text editor.
2. Between the opening and closing `workbook` tags, insert opening and closing `preferences` tags so that it looks like this:
    
    <?xml version='1.0'?>  
    <workbook>  
    <preferences>  
    </preferences>  
    </workbook>
    
    **Note**: If your **Preferences.tps** file already has preferences tags, you don't need to add them again.

1. Follow one of the next procedures to create a custom color palette by inserting `color-palette` tags between the `preferences` tags. For example:
    
    <?xml version='1.0'?>	  
    <workbook>  
    <preferences>   
    <color-palette name="MyColors" type="regular">  
    <color>#1e4c56</color>  
    <color>#cba94b</color>  
    </color-palette>  
    </preferences>  
    </workbook>
    
    Color palettes can be categorical (`type="regular"`), sequential (`type="ordered-sequential"`), or diverging (`type="ordered-diverging"`).
2. To add more palettes, insert another set of `color-palette` tags.
    
    <?xml version='1.0'?>	  
    <workbook>  
    <preferences>   
    <color-palette name="MyColors" type="regular">  
    <color>#1e4c56</color>  
    <color>#cba94b</color>  
    </color-palette>  
    <color-palette name="MoreColors" type="regular">  
    <color>#ffe96f</color>  
    <color>#799a0d</color>  
    </color-palette>  
    </preferences>  
    </workbook>
3. You must restart Tableau Desktop to see the new color palettes.

### Create a categorical palette

A categorical color palette contains several distinct colors that can be assigned to discrete dimension members. For example, when you put a discrete dimension such as Region on the Color card, the categorical color legend is used.

![The legend with four color-coded regions.](/tableau/current/en-us/public/desktop/en-us/Img/custom_color12.png)

In the preferences file, a categorical palette is `type="regular"`.

Build a custom categorical color palette

The following is an example of what to add between the `preferences` tags to add a categorical color palette. Note that the `type` attribute is specified as regular, which identifies this palette as a categorical palette.

**To create a custom categorical color palette:**

1. In the **Preferences.tps** file, between the "preferences" tags, paste the following. Be sure to use straight quotation marks, not curly quotation marks, to delimit the palette's name and type.
    
    <color-palette name="My Categorical Palette" type="regular">  
    <color>#eb912b</color>  
    <color>#7099a5</color>
    <color>#c71f34</color>                 
    <color>#1d437d</color>                  
    <color>#e8762b</color>             
    <color>#5b6591</color>  
    <color>#59879b</color>  
    </color-palette>
2. Save the **Preferences.tps** file and then restart Tableau Desktop.
3. Open a data source, such as the Superstore - Sample data source.
4. From the Data pane, drag a discrete dimension, such as **Region**, to **Color**.
5. Click the color legend menu arrow and select **Edit Colors**.
    
    ![Context menu with options to edit colors, format legends, show and edit titles, highlight selected items, sort, and hide a card.](/tableau/current/en-us/public/desktop/en-us/Img/custom_color9.png)
6. In the Edit Colors dialog box, from the palette drop-down list, select your new custom palette.
    
    ![Edit colors dialog with options for selecting data items and assigning color palettes.](/tableau/current/en-us/public/desktop/en-us/Img/custom_color13.png)
7. Click the **Assign Palette** button to assign the custom colors to each respective field.
8. Click **OK**.
    
    ![The Edit Colors dialog box for regional data with options to assign and reset palettes.](/tableau/current/en-us/public/desktop/en-us/Img/custom_color5.png)

### Create a sequential palette

Another type of palette is the sequential color palette. This type of color palette is used for continuous fields, typically for measures. Typically, a sequential palette shows a single color, varying in intensity.

You must specify at least the two end colors in the sequential color range. Tableau will extrapolate the shades in between.

![A dialog to choose a color palette for sales data.](/tableau/current/en-us/public/desktop/en-us/Img/custom_color2.png)

Build a custom sequential color palette

The following is an example of what to add between the `preferences` tags to add a sequential color palette. Note that the `type` attribute is specified as `ordered-sequential`, which identifies this palette as a sequential palette.

**To create a custom sequential color palette:**

1. In the Preferences.tps file, between the `preferences` tags, paste the following. Be sure to use straight quotation marks, not curly quotation marks, to delimit the palette's name and type.
    
    <color-palette name="My Sequential Palette" type="ordered-sequential">  
                    <color>#eb912b</color>  
                    <color>#eb9c42</color>  
                    <color>#ebad67</color>  
                    <color>#eabb86</color>  
                    <color>#eacba8</color>  
                    <color>#ebd8c2</color>  
                    </color-palette>
2. Save the Preferences.tps file and then restart Tableau Desktop.
3. Open a data source, such as the Superstore- Sample data source.
4. From the Data pane, drag a measure (such as **Sales**) to **Color**.
5. Click the color legend menu arrow, and select **Edit Colors**.
6. In the Edit Colors dialog box, from the palette drop-down list, select your custom palette.
7. If you want each color gradation to be defined within a box, select the **Stepped Color** check box, and in the Steps text box, type the number of color steps you want to display in the bar.
8. Click the **Advanced** button.
9. Select the **Start** check box, and in the text box, type the low end number you want for the continuum.
10. Click the **Apply** button to see the result, and make adjustments as needed. The color will range from high to low intensity (or the reverse) based on the order you specify in the Preferences.tps file. The default for sequential color palettes in Tableau is to make the high end of the continuum intense and the low end pale, though selecting the Reversed check box will do the opposite.
    
    ![A color-editing dialog box, complete with a color palette, slider, and range control settings and the text editor with the custom palette settings.](/tableau/current/en-us/public/desktop/en-us/Img/custom_color6_0.png)

### Create a diverging color palette

The third type of color palette is a diverging color palette. Instead of a gradient from one extreme to the other, a diverging palette is like two sequential palettes that share a color in the middle but have different extremes. This type of palette shows two ranges of values using color intensity (how dark or light) to show the magnitude of the number and the actual color (orange or blue) to show which range the number is from. Diverging palettes are most commonly used to show the difference between positive and negative numbers.

![A color gradient scale indicates a total profit of $523,589](/tableau/current/en-us/public/desktop/en-us/Img/divergent_standard.png)

Build a custom diverging color palette

The following is an example of what to add between the `preferences` tags to add a diverging color palette. Note that the `type` attribute is specified as ordered-diverging, which identifies this palette as a diverging palette.

**To create a custom diverging color palette:**

1. In the **Preferences.tps** file, between the `preferences` tags, paste the following. Be sure to use straight quotation marks, not curly quotation marks, to delimit the palette's name and type.
    
    <color-palette name="My Diverging Palette" type="ordered-diverging">  
    <color>#eb912b</color>  
    <color>#59879b</color>  
    </color-palette>
2. Save the **Preferences.tps** file and then restart Tableau Desktop.
3. Open a data source, such as the Superstore - Sample data source.
4. Click the **Assign Palette** button. The colors in the palette are used in the order they appear in the Preferences file.

![The edit colors dialog showing a diverging color palette with specific monetary ranges and the text editor with the custom palette settings.](/tableau/current/en-us/public/desktop/en-us/Img/custom_color7_0.png)

### Use discontinued (classic) color palettes  

In version 10.0, Tableau created new color palettes, updated some existing ones (such as Tableau 10 and Tableau 20), and discontinued others. If you want to keep using a color palette that was discontinued, you can edit your Preferences.tps file to add the hex values for the palette. You can add as many color palettes as you like.

Hex values for discontinued color palettes

The table below lists discontinued color palettes, along with the XML code and hex values you can use in your Preferences.tps file to restore them. If you use the code as-is, palette names will start with Classic to indicate that they're from before version 10.0. In many cases, there are updated versions of color palettes that have been discontinued.

<table class="table--plain">
                            <colgroup><col>
                            <col>
                            </colgroup><tbody>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <th style="text-align: left;" class="TableStyle-Basic-Border-BodyE-Column1-Body1">Version 9.x palette name</th>
                                    <th style="text-align: left;" class="TableStyle-Basic-Border-BodyD-Column1-Body1">Version 9.x HEX Values</th>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p style="text-align: left;">Tableau 10</p>
                                        <p style="text-align: left;">Now called <b>Tableau Classic 10</b>.</p>
                                        <p style="text-align: left;">
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/tableau-10.png" alt="A color palette of ten colors.">
                                        </p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 10" type="regular"&gt;<br>&lt;color&gt;#17becf&lt;/color&gt;
&lt;color&gt;#bcbd22&lt;/color&gt;
&lt;color&gt;#7f7f7f&lt;/color&gt;
&lt;color&gt;#e377c2&lt;/color&gt;
&lt;color&gt;#8c564b&lt;/color&gt;
&lt;color&gt;#9467bd&lt;/color&gt;
&lt;color&gt;#d62728&lt;/color&gt;
&lt;color&gt;#2ca02c&lt;/color&gt;
&lt;color&gt;#ff7f0e&lt;/color&gt;
&lt;color&gt;#1f77b4&lt;/color&gt;
<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Tableau 10 Medium</p>
                                        <p>Now called<b>Tableau Classic Medium</b>.</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/tableau-10-medium.png" alt="A color palette of ten colors.">
                                        </p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 10 Medium" type="regular"&gt;
<br>&lt;color&gt;#6dccda&lt;/color&gt;
&lt;color&gt;#cdcc5d&lt;/color&gt;
&lt;color&gt;#a2a2a2&lt;/color&gt;
&lt;color&gt;#ed97ca&lt;/color&gt;
&lt;color&gt;#a8786e&lt;/color&gt;
&lt;color&gt;#ad8bc9&lt;/color&gt;
&lt;color&gt;#ed665d&lt;/color&gt;
&lt;color&gt;#67bf5c&lt;/color&gt;
&lt;color&gt;#ff9e4a&lt;/color&gt;
&lt;color&gt;#729ece&lt;/color&gt;
<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Tableau 10 Light</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/tableau-10-light.png" alt="A color palette of ten pastel colors.">
                                        </p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 10 Light" type="regular"&gt;
<br>&lt;color&gt;#9edae5&lt;/color&gt;
&lt;color&gt;#dbdb8d&lt;/color&gt;
&lt;color&gt;#c7c7c7&lt;/color&gt;
&lt;color&gt;#f7b6d2&lt;/color&gt;
&lt;color&gt;#c49c94&lt;/color&gt;
&lt;color&gt;#c5b0d5&lt;/color&gt;
&lt;color&gt;#ff9896&lt;/color&gt;
&lt;color&gt;#98df8a&lt;/color&gt;
&lt;color&gt;#ffbb78&lt;/color&gt;
&lt;color&gt;#aec7e8&lt;/color&gt;
<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Tableau 20</p>
                                        <p>Now called<b>Tableau Classic 20</b>.</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/tableau-20.png" alt="A color palette of twenty colors.">
                                        </p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic 20" type="regular"&gt;
&lt;color&gt;#9edae5&lt;/color&gt;
&lt;color&gt;#17becf&lt;/color&gt;
&lt;color&gt;#dbdb8d&lt;/color&gt;
&lt;color&gt;#bcbd22&lt;/color&gt;
&lt;color&gt;#c7c7c7&lt;/color&gt;
&lt;color&gt;#7f7f7f&lt;/color&gt;
&lt;color&gt;#f7b6d2&lt;/color&gt;
&lt;color&gt;#e377c2&lt;/color&gt;
&lt;color&gt;#c49c94&lt;/color&gt;
&lt;color&gt;#8c564b&lt;/color&gt;
&lt;color&gt;#c5b0d5&lt;/color&gt;
&lt;color&gt;#9467bd&lt;/color&gt;
&lt;color&gt;#ff9896&lt;/color&gt;
&lt;color&gt;#d62728&lt;/color&gt;
&lt;color&gt;#98df8a&lt;/color&gt;
&lt;color&gt;#2ca02c&lt;/color&gt;
&lt;color&gt;#ffbb78&lt;/color&gt;
&lt;color&gt;#ff7f0e&lt;/color&gt;
&lt;color&gt;#aec7e8&lt;/color&gt;
&lt;color&gt;#1f77b4&lt;/color&gt;
<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Gray 5 </p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/tableau-gray5.png" alt="A color palette of shades of gray">
                                        </p>
                                        <p>Replaced with <span class="uicontrol">Seattle Grays</span>.</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Gray 5" type="regular"&gt;
&lt;color&gt;#cfcfcf&lt;/color&gt;
&lt;color&gt;#8f8782&lt;/color&gt;
&lt;color&gt;#414451&lt;/color&gt;
&lt;color&gt;#a5acaf&lt;/color&gt;
&lt;color&gt;#60636a&lt;/color&gt;
<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Color Blind 10</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/tableau-color-blind.png" alt="A color-blind accessible color palette">
                                        </p>
                                        <p>Updated as <span class="uicontrol">Color Blind</span>.</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Color Blind" type="regular"&gt;
<br>&lt;color&gt;#cfcfcf&lt;/color&gt;
&lt;color&gt;#ffbc79&lt;/color&gt;
&lt;color&gt;#a2c8ec&lt;/color&gt;
&lt;color&gt;#898989&lt;/color&gt;
&lt;color&gt;#c85200&lt;/color&gt;
&lt;color&gt;#5f9ed1&lt;/color&gt;
&lt;color&gt;#595959&lt;/color&gt;
&lt;color&gt;#ababab&lt;/color&gt;
&lt;color&gt;#ff800e&lt;/color&gt;
&lt;color&gt;#006ba4&lt;/color&gt;
<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Traffic Light </p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/tableau-traffic-light.png" alt="Traffice light Tableau color palette.">
                                        </p>
                                        <p>Updated as<span class="uicontrol">Traffic Light.</span></p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Traffic Light" type="regular"&gt;
<br>&lt;color&gt;#9fcd99&lt;/color&gt;
&lt;color&gt;#ffdd71&lt;/color&gt;
&lt;color&gt;#f26c64&lt;/color&gt;
&lt;color&gt;#69b764&lt;/color&gt;
&lt;color&gt;#ffc156&lt;/color&gt;
&lt;color&gt;#d82526&lt;/color&gt;
&lt;color&gt;#309343&lt;/color&gt;
&lt;color&gt;#dba13a&lt;/color&gt;
&lt;color&gt;#b10318&lt;/color&gt;
<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Purple-Gray 6  </p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/tableau-purple_pink_gray_6.png" alt="A color palette of 6 shades of purple, pink, and gray">
                                        </p>
                                        <p>Discontinued.</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Purple-Gray 6" type="regular"&gt;
<br>&lt;color&gt;#d7d5c5&lt;/color&gt;
&lt;color&gt;#d098ee&lt;/color&gt;
&lt;color&gt;#995688&lt;/color&gt;
&lt;color&gt;#94917b&lt;/color&gt;
&lt;color&gt;#dc5fbd&lt;/color&gt;
&lt;color&gt;#7b66d2&lt;/color&gt;
<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Purple-Gray 12 </p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/tableau-purple_pink_gray_12.png" alt="A color palette of 12 shades of purple, pink, and gray">
                                        </p>
                                        <p>Updated as <span class="uicontrol">Purple-Pink-Gray</span>.</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Purple-Gray 12" type="regular"&gt;
<br>&lt;color&gt;#dbd4c5&lt;/color&gt;
&lt;color&gt;#8b7c6e&lt;/color&gt;
&lt;color&gt;#d098ee&lt;/color&gt;
&lt;color&gt;#ab6ad5&lt;/color&gt;
&lt;color&gt;#d898ba&lt;/color&gt;
&lt;color&gt;#995688&lt;/color&gt;
&lt;color&gt;#b4b19b&lt;/color&gt;
&lt;color&gt;#5f5a41&lt;/color&gt;
&lt;color&gt;#ffc0da&lt;/color&gt;
&lt;color&gt;#dc5fbd&lt;/color&gt;
&lt;color&gt;#a699e8&lt;/color&gt;
&lt;color&gt;#7b66d2&lt;/color&gt;
<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Green-Orange 6 </p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/tableau-green-orange-cyan-yellow-6.png" alt="A color palette of 6 shades of green, orange, and yellow">
                                        </p>
                                        <p>Discontinued. </p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green-Orange 6" type="regular"&gt;
<br>&lt;color&gt;#b85a0d&lt;/color&gt;
&lt;color&gt;#39737c&lt;/color&gt;
&lt;color&gt;#ffd94a&lt;/color&gt;
&lt;color&gt;#3cb7cc&lt;/color&gt;
&lt;color&gt;#ff7f0f&lt;/color&gt;
&lt;color&gt;#32a251&lt;/color&gt;
<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Green-Orange 12 </p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/tableau-green-orange-cyan-yellow-12.png" alt="A color palette of 12 shades of green, orange, and yellow">
                                        </p>
                                        <p>Updated as <span class="uicontrol">Green-Orange-Teal</span>.</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green-Orange 12" type="regular"&gt;
<br>&lt;color&gt;#ccc94d&lt;/color&gt;
&lt;color&gt;#82853b&lt;/color&gt;
&lt;color&gt;#86b4a9&lt;/color&gt;
&lt;color&gt;#39737c&lt;/color&gt;
&lt;color&gt;#ffd94a&lt;/color&gt;
&lt;color&gt;#b85a0d&lt;/color&gt;
&lt;color&gt;#98d9e4&lt;/color&gt;
&lt;color&gt;#3cb7cc&lt;/color&gt;
&lt;color&gt;#ffb977&lt;/color&gt;
&lt;color&gt;#ff7f0f&lt;/color&gt;
&lt;color&gt;#acd98d&lt;/color&gt;
&lt;color&gt;#32a251&lt;/color&gt;
<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Blue-Red 6 </p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/tableau-blue-red-brown-6.png" alt="A color palette of 5 shades of blue, red, and brown">
                                        </p>
                                        <p>Discontinued.</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Blue-Red 6" type="regular"&gt;
<br>&lt;color&gt;#e9c39b&lt;/color&gt;
&lt;color&gt;#ea6b73&lt;/color&gt;
&lt;color&gt;#6ba3d6&lt;/color&gt;
&lt;color&gt;#ac613c&lt;/color&gt;
&lt;color&gt;#f02720&lt;/color&gt;
&lt;color&gt;#2c69b0&lt;/color&gt;
<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Blue-Red 12 </p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/tableau-blue-red-brown-12.png" alt="A color palette of 12 shades of red, brown, and blue.">
                                        </p>
                                        <p>Updated as <span class="uicontrol">Blue-Red-Brown</span>.</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Blue-Red 12" type="regular"&gt;
<br>&lt;color&gt;#f4737a&lt;/color&gt;
&lt;color&gt;#bd0a36&lt;/color&gt;
&lt;color&gt;#ddc9b4&lt;/color&gt;
&lt;color&gt;#ac8763&lt;/color&gt;
&lt;color&gt;#b5dffd&lt;/color&gt;
&lt;color&gt;#6ba3d6&lt;/color&gt;
&lt;color&gt;#e9c39b&lt;/color&gt;
&lt;color&gt;#ac613c&lt;/color&gt;
&lt;color&gt;#ffb6b0&lt;/color&gt;
&lt;color&gt;#f02720&lt;/color&gt;
&lt;color&gt;#b5c8e2&lt;/color&gt;
&lt;color&gt;#2c69b0&lt;/color&gt;
<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Cyclic </p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/tableau-cyclic.png" alt="A gradient color palette ">
                                        </p>
                                        <p>Updated as <span class="uicontrol">Hue Circle</span>.</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Cyclic" type="regular"&gt;<br>&lt;color&gt;#6f63bb&lt;/color&gt;
&lt;color&gt;#8a60b0&lt;/color&gt;
&lt;color&gt;#ba43b4&lt;/color&gt;
&lt;color&gt;#c7519c&lt;/color&gt;
&lt;color&gt;#d63a3a&lt;/color&gt;
&lt;color&gt;#ff7f0e&lt;/color&gt;
&lt;color&gt;#ffaa0e&lt;/color&gt;
&lt;color&gt;#ffbf50&lt;/color&gt;
&lt;color&gt;#bcbd22&lt;/color&gt;
&lt;color&gt;#78a641&lt;/color&gt;
&lt;color&gt;#2ca030&lt;/color&gt;
&lt;color&gt;#12a2a8&lt;/color&gt;
&lt;color&gt;#1f83b4&lt;/color&gt;
<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Green </p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/tableau-green.png" alt="A green gradient">
                                        </p>
                                        <p>Updated. </p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green" type="ordered-sequential"&gt;
<br>&lt;color&gt;#09622a&lt;/color&gt;
&lt;color&gt;#1a7232&lt;/color&gt;
&lt;color&gt;#27823b&lt;/color&gt;
&lt;color&gt;#339444&lt;/color&gt;
&lt;color&gt;#69a761&lt;/color&gt;
&lt;color&gt;#94bb83&lt;/color&gt;
&lt;color&gt;#bccfb4&lt;/color&gt;
<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Gray </p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/tableau-gray.png" alt="A gray gradient">
                                        </p>
                                        <p>Updated. </p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Gray" type="ordered-sequential"&gt;
<br>&lt;color&gt;#1e1e1e&lt;/color&gt;
&lt;color&gt;#282828&lt;/color&gt;
&lt;color&gt;#333333&lt;/color&gt;
&lt;color&gt;#3f3f3f&lt;/color&gt;
&lt;color&gt;#4b4b4b&lt;/color&gt;
&lt;color&gt;#585858&lt;/color&gt;
&lt;color&gt;#666666&lt;/color&gt;
&lt;color&gt;#747474&lt;/color&gt;
&lt;color&gt;#838383&lt;/color&gt;
&lt;color&gt;#929292&lt;/color&gt;
&lt;color&gt;#a2a2a2&lt;/color&gt;
&lt;color&gt;#b2b2b2&lt;/color&gt;
&lt;color&gt;#c3c3c3&lt;/color&gt;
<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Blue </p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/tableau-blue.png" alt="A blue gradient">
                                        </p>
                                        <p>Updated. </p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Blue" type="ordered-sequential"&gt;
<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#7bc8e2&lt;/color&gt;
&lt;color&gt;#b4d4da&lt;/color&gt;
<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Red </p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/tableau-red.png" alt="A red gradient">
                                        </p>
                                        <p>Updated. </p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red" type="ordered-sequential"&gt;
<br>&lt;color&gt;#9c0824&lt;/color&gt;
&lt;color&gt;#b10c1d&lt;/color&gt;
&lt;color&gt;#c21417&lt;/color&gt;
&lt;color&gt;#cf1719&lt;/color&gt;
&lt;color&gt;#d8392c&lt;/color&gt;
&lt;color&gt;#e35745&lt;/color&gt;
&lt;color&gt;#f57667&lt;/color&gt;
&lt;color&gt;#f89a90&lt;/color&gt;
&lt;color&gt;#eac0bd&lt;/color&gt;
<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Orange </p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/tableau-orange.png" alt="An orange gradient">
                                        </p>
                                        <p>Updated. </p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange" type="ordered-sequential"&gt;
<br>&lt;color&gt;#7b3014&lt;/color&gt;
&lt;color&gt;#a33202&lt;/color&gt;
&lt;color&gt;#d74401&lt;/color&gt;
&lt;color&gt;#f06511&lt;/color&gt;
&lt;color&gt;#fd8938&lt;/color&gt;
&lt;color&gt;#fdab67&lt;/color&gt;
&lt;color&gt;#f0c294&lt;/color&gt;
<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Area Red </p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/tableau-area-red.png" alt="A red gradient">
                                        </p>
                                        <p>Discontinued. </p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area Red" type="ordered-sequential"&gt;
<br>&lt;color&gt;#bd1100&lt;/color&gt;
&lt;color&gt;#c92b14&lt;/color&gt;
&lt;color&gt;#d43e25&lt;/color&gt;
&lt;color&gt;#e04e35&lt;/color&gt;
&lt;color&gt;#ea5e45&lt;/color&gt;
&lt;color&gt;#f46b55&lt;/color&gt;
&lt;color&gt;#fd7864&lt;/color&gt;
&lt;color&gt;#fe8b7a&lt;/color&gt;
&lt;color&gt;#fd9c8f&lt;/color&gt;
&lt;color&gt;#fbb3ab&lt;/color&gt;
&lt;color&gt;#f5cac7&lt;/color&gt;
<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Area Green </p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/tableau-area-green.png" alt="A green gradient">
                                        </p>
                                        <p>Discontinued.</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area Green" type="ordered-sequential"&gt;
<br>&lt;color&gt;#3c8200&lt;/color&gt;
&lt;color&gt;#4a8c1c&lt;/color&gt;
&lt;color&gt;#569735&lt;/color&gt;
&lt;color&gt;#60a24d&lt;/color&gt;
&lt;color&gt;#6cae59&lt;/color&gt;
&lt;color&gt;#7abc5f&lt;/color&gt;
&lt;color&gt;#8ac765&lt;/color&gt;
&lt;color&gt;#9ad26d&lt;/color&gt;
&lt;color&gt;#acdc7a&lt;/color&gt;
&lt;color&gt;#c3e394&lt;/color&gt;
&lt;color&gt;#dbe8b4&lt;/color&gt;
<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Area Brown </p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/tableau-area-brown.png" alt="A warm brown gradient">
                                        </p>
                                        <p>Discontinued.</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area-Brown" type="ordered-sequential"&gt;
<br>&lt;color&gt;#bb5137&lt;/color&gt;
&lt;color&gt;#bb6348&lt;/color&gt;
&lt;color&gt;#bb7359&lt;/color&gt;
&lt;color&gt;#c08262&lt;/color&gt;
&lt;color&gt;#cc8f63&lt;/color&gt;
&lt;color&gt;#d89c63&lt;/color&gt;
&lt;color&gt;#e4aa63&lt;/color&gt;
&lt;color&gt;#f0b763&lt;/color&gt;
&lt;color&gt;#f7c577&lt;/color&gt;
&lt;color&gt;#f6d29c&lt;/color&gt;
&lt;color&gt;#f3e0c2&lt;/color&gt;
<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Red-Green Diverging</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/tableau-red-green.png" alt="A gradient from red to green.">
                                        </p>
                                        <p>Updated. </p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-Green" type="ordered-diverging"&gt;
<br>&lt;color&gt;#09622a&lt;/color&gt;
&lt;color&gt;#1e7735&lt;/color&gt;
&lt;color&gt;#2f8e41&lt;/color&gt;
&lt;color&gt;#69a761&lt;/color&gt;
&lt;color&gt;#a2c18f&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fc8375&lt;/color&gt;
&lt;color&gt;#df513f&lt;/color&gt;
&lt;color&gt;#d11719&lt;/color&gt;
&lt;color&gt;#bd1316&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;
<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Red-Blue Diverging</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/tableau-red-blue.png" alt="A gradient from red to blue">
                                        </p>
                                        <p>Updated. </p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-Blue" type="ordered-diverging"&gt;
<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fc8375&lt;/color&gt;
&lt;color&gt;#df513f&lt;/color&gt;
&lt;color&gt;#d11719&lt;/color&gt;
&lt;color&gt;#bd1316&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;
<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Red-Black Diverging</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/tableau-red-black.png" alt="A gradient from red to black">
                                        </p>
                                        <p>Updated. </p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-Black" type="ordered-diverging"&gt;
<br>&lt;color&gt;#1e1e1e&lt;/color&gt;
&lt;color&gt;#383838&lt;/color&gt;
&lt;color&gt;#565656&lt;/color&gt;
&lt;color&gt;#777777&lt;/color&gt;
&lt;color&gt;#9b9b9b&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fc8375&lt;/color&gt;
&lt;color&gt;#df513f&lt;/color&gt;
&lt;color&gt;#d11719&lt;/color&gt;
&lt;color&gt;#bd1316&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;
<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Area Red-Green Diverging</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/tableau-area-red-green.png" alt="A gradient from red to green.">
                                        </p>
                                        <p>Discontinued.</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Area Red-Green" type="ordered-diverging"&gt; <br>&lt;color&gt;#4a8c1c&lt;/color&gt;
&lt;color&gt;#559633&lt;/color&gt;
&lt;color&gt;#5ea049&lt;/color&gt;
&lt;color&gt;#69aa56&lt;/color&gt;
&lt;color&gt;#75b65d&lt;/color&gt;
&lt;color&gt;#82c162&lt;/color&gt;
&lt;color&gt;#90cb68&lt;/color&gt;
&lt;color&gt;#a0d571&lt;/color&gt;
&lt;color&gt;#b1de7f&lt;/color&gt;
&lt;color&gt;#c7e298&lt;/color&gt;
&lt;color&gt;#e9dabe&lt;/color&gt;
&lt;color&gt;#fca294&lt;/color&gt;
&lt;color&gt;#fe8e7e&lt;/color&gt;
&lt;color&gt;#fd7e6b&lt;/color&gt;
&lt;color&gt;#f7705b&lt;/color&gt;
&lt;color&gt;#ef654d&lt;/color&gt;
&lt;color&gt;#e6583e&lt;/color&gt;
&lt;color&gt;#dc4930&lt;/color&gt;
&lt;color&gt;#d23a21&lt;/color&gt;
&lt;color&gt;#c82912&lt;/color&gt;
&lt;color&gt;#bd1100&lt;/color&gt;
<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Orange-Blue Diverging</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/tableau-orange-blue.png" alt="A gradient from orange to blue">
                                        </p>
                                        <p>Updated. </p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange-Blue" type="ordered-diverging"&gt;
<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#7bc8e2&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#fdab67&lt;/color&gt;
&lt;color&gt;#fd8938&lt;/color&gt;
&lt;color&gt;#f06511&lt;/color&gt;
&lt;color&gt;#d74401&lt;/color&gt;
&lt;color&gt;#a33202&lt;/color&gt;
&lt;color&gt;#7b3014&lt;/color&gt;
<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Green-Blue Diverging</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/tableau-green-blue.png" alt="A gradient from green to blue">
                                        </p>
                                        <p>Updated. </p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Green-Blue" type="ordered-diverging"&gt;
<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#1c5998&lt;/color&gt;
&lt;color&gt;#1c73b1&lt;/color&gt;
&lt;color&gt;#3a87b7&lt;/color&gt;
&lt;color&gt;#67add4&lt;/color&gt;
&lt;color&gt;#cacaca&lt;/color&gt;
&lt;color&gt;#a2c18f&lt;/color&gt;
&lt;color&gt;#69a761&lt;/color&gt;
&lt;color&gt;#2f8e41&lt;/color&gt;
&lt;color&gt;#1e7735&lt;/color&gt;
&lt;color&gt;#09622a&lt;/color&gt;
<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Red-White-Green Diverging</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/tableau-red-white-green.png" alt="A gradient from red to white to green">
                                        </p>
                                        <p>Updated. </p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Green" type="ordered-diverging"&gt;
<br>&lt;color&gt;#09622a&lt;/color&gt;
&lt;color&gt;#297839&lt;/color&gt;
&lt;color&gt;#428f49&lt;/color&gt;
&lt;color&gt;#74af72&lt;/color&gt;
&lt;color&gt;#b9d7b7&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fcb4a5&lt;/color&gt;
&lt;color&gt;#e86753&lt;/color&gt;
&lt;color&gt;#cc312b&lt;/color&gt;
&lt;color&gt;#b41f27&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;
<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Red-White-Black Diverging</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/tableau-red-white-black.png" alt="A gradient from red to white to black">
                                        </p>
                                        <p>Updated. </p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Black" type="ordered-diverging"&gt;
<br>&lt;color&gt;#1e1e1e&lt;/color&gt;
&lt;color&gt;#393939&lt;/color&gt;
&lt;color&gt;#575757&lt;/color&gt;
&lt;color&gt;#838383&lt;/color&gt;
&lt;color&gt;#bfbfbf&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fcb4a5&lt;/color&gt;
&lt;color&gt;#e86753&lt;/color&gt;
&lt;color&gt;#cc312b&lt;/color&gt;
&lt;color&gt;#b41f27&lt;/color&gt;
&lt;color&gt;#9c0824&lt;/color&gt;
<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Orange-White-Blue	Diverging</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/tableau-orange-white-blue.png" alt="A gradient from orange to white to blue">
                                        </p>
                                        <p>Updated. </p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange-White-Blue" type="ordered-diverging"&gt;
<br>&lt;color&gt;#26456e&lt;/color&gt;
&lt;color&gt;#2e5f8a&lt;/color&gt;
&lt;color&gt;#3679a8&lt;/color&gt;
&lt;color&gt;#6a9ec5&lt;/color&gt;
&lt;color&gt;#b7cde2&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#ffc2a1&lt;/color&gt;
&lt;color&gt;#fb8547&lt;/color&gt;
&lt;color&gt;#d85a13&lt;/color&gt;
&lt;color&gt;#a84415&lt;/color&gt;
&lt;color&gt;#7b3014&lt;/color&gt;
<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Red-White-Black Light	</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/tableau-red-white-black-light.png" alt="A pale gradient from red to white to black">
                                        </p>
                                        <p>Discontinued.</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Black Light" type="ordered-diverging"&gt;
<br>&lt;color&gt;#c6c6c6&lt;/color&gt;
&lt;color&gt;#d1d1d1&lt;/color&gt;
&lt;color&gt;#dddddd&lt;/color&gt;
&lt;color&gt;#e8e8e8&lt;/color&gt;
&lt;color&gt;#f3f3f3&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fff0f0&lt;/color&gt;
&lt;color&gt;#ffe0e1&lt;/color&gt;
&lt;color&gt;#ffd1d3&lt;/color&gt;
&lt;color&gt;#ffc2c5&lt;/color&gt;
<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Orange-White-Blue Light	Diverging</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/tableau-orange-white-blue-light.png" alt="A pale gradient from orange to white to blue">
                                        </p>
                                        <p>Discontinued.</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Orange-White-Blue Light" type="ordered-diverging"&gt;
<br>&lt;color&gt;#c4d8f3&lt;/color&gt;
&lt;color&gt;#d0e0f6&lt;/color&gt;
&lt;color&gt;#dce8f8&lt;/color&gt;
&lt;color&gt;#e8effa&lt;/color&gt;
&lt;color&gt;#f3f7fd&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fff5eb&lt;/color&gt;
&lt;color&gt;#ffead8&lt;/color&gt;
&lt;color&gt;#ffe0c5&lt;/color&gt;
&lt;color&gt;#ffd6b1&lt;/color&gt;
&lt;color&gt;#ffcc9e&lt;/color&gt;
<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyE-Column1-Body1">
                                        <p>Red-White-Green Light	Diverging</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/tableau-red-white-green-light.png" alt="A pale gradient from red to white to green">
                                        </p>
                                        <p>Discontinued.</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>&lt;color-palette name="Classic Red-White-Green Light" type="ordered-diverging"&gt;
<br>&lt;color&gt;#b7e6a7&lt;/color&gt;
&lt;color&gt;#c6ebb8&lt;/color&gt;
&lt;color&gt;#d5f0ca&lt;/color&gt;
&lt;color&gt;#e3f5db&lt;/color&gt;
&lt;color&gt;#f1faed&lt;/color&gt;
&lt;color&gt;#ffffff&lt;/color&gt;
&lt;color&gt;#fff0f0&lt;/color&gt;
&lt;color&gt;#ffe0e1&lt;/color&gt;
&lt;color&gt;#ffd1d3&lt;/color&gt;
&lt;color&gt;#ffc2c5&lt;/color&gt;
&lt;color&gt;#ffb2b6&lt;/color&gt;
<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                                <tr class="TableStyle-Basic-Border-Body-Body1">
                                    <td class="TableStyle-Basic-Border-BodyB-Column1-Body1">
                                        <p>Red-Green Light Diverging	</p>
                                        <p>
                                            <img src="https://help.tableau.com/current/public/desktop/en-us/Img/tableau-red-green-light.png" alt="A pale gradient from red to green">
                                        </p>
                                        <p>Discontinued.</p>
                                    </td>
                                    <td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><code>&lt;color-palette name="Classic Red-Green Light" type="ordered-diverging"&gt;
<br>&lt;color&gt;#b7e6a7&lt;/color&gt;
&lt;color&gt;#c1e6b4&lt;/color&gt;
&lt;color&gt;#cae6c0&lt;/color&gt;
&lt;color&gt;#d4e6cc&lt;/color&gt;
&lt;color&gt;#dde6d9&lt;/color&gt;
&lt;color&gt;#e5e5e5&lt;/color&gt;
&lt;color&gt;#ecdbdc&lt;/color&gt;
&lt;color&gt;#f2d1d2&lt;/color&gt;
&lt;color&gt;#f8c7c9&lt;/color&gt;
&lt;color&gt;#fcbdc0&lt;/color&gt;
&lt;color&gt;#ffb2b6&lt;/color&gt;
<br>&lt;/color-palette&gt;</code>
                                    </td>
                                </tr>
                            </tbody>
                        </table>