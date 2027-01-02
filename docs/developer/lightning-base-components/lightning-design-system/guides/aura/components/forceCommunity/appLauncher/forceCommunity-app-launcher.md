---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 44cfdba7f5c9c26f7364208b9b40e59ac8125b6b1e6a26183758ef1dabfd2c47
title: App Launcher (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/lightning-base-components/lightning-design-system/guides/aura/components/forceCommunity/appLauncher/forceCommunity-app-launcher.md
canonical_url: https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/forceCommunity-app-launcher.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0493479f042396a34f0e8bc1fd61786558c39ca83abb1e3ff452b16083e47104
products:
  - Salesforce Platform
---
# App Launcher (Beta)

**`forceCommunity:appLauncher`**

Displays the App Launcher in Experience Builder sites to make it easy for members to move between their Experience Builder sites and their Salesforce org.

**For Use In**

Experience Builder Sites


**Develop**


A `forceCommunity:appLauncher` component represents an App Launcher icon. Clicking this icon presents users with tiles that link to their Experience Builder sites, connected apps, Salesforce apps, and on-premises applications. Members see only the sites and apps that they’re authorized to see according to their profile or permission sets. To let members see the App Launcher, you must also enable the Show App Launcher in Experiences permission in user profiles in Setup. This component is not available in the Salesforce mobile app or in Salesforce Tabs + Visualforce sites.

```xml
<aura:component>
    <forceCommunity:appLauncher/>
</aura:component>
```

If you include the App Launcher in a custom theme layout, it is visible to all pages that use that custom theme layout.

Here’s an example custom theme layout component that uses the default Navigation Menu and includes `forceCommunity:appLauncher`.

```xml
<aura:component implements="forceCommunity:themeLayout" access="global" description="Sample Custom Theme Layout">
    <aura:attribute name="search" type="Aura.Component[]" required="false"/>
    <aura:attribute name="profileMenu" type="Aura.Component[]" required="false"/>
    <aura:attribute name="navBar" type="Aura.Component[]" required="false"/>
    <aura:attribute name="newHeader" type="Aura.Component[]" required="false"/>
    	<div>
        	<div class="appLauncher">
               <forceCommunity:appLauncher/>
         	</div>
        	<div class="searchRegion">
        	    {!v.search}
        	</div>
        	<div class="profileMenuRegion">
            	{!v.profileMenu}
        	</div>
        	<div class="navigation">
            	{!v.navBar}
        	</div>
        	<div class="newHeader">
            	{!v.newHeader}
        	</div>
        	<div class="mainContentArea">
            	{!v.body}
        	</div>
    	</div>
	</aura:component>
```

You can either use the App Launcher that’s included in the default Navigation Menu, or include it in the custom theme layout and hide the App Launcher in the default Navigation Menu. To remove the App Launcher in the default Navigation Menu, select Hide App Launcher in header in the Navigation Menu property editor in Experience Builder.

Alternatively, you could create a custom Navigation Menu that includes a `forceCommunity:appLauncher` component. Then you could use this menu in a custom theme layout.

Here's an example custom navigation menu component that includes the `forceCommunity:appLauncher` component.

```xml
<aura:component extends="forceCommunity:navigationMenuBase" implements="forceCommunity:availableForAllPageTypes">
	<ul onclick="{!c.onClick}">
		<li><forceCommunity:appLauncher/></li>
		<aura:iteration items="{!v.menuItems}" var="item">
			<aura:if isTrue="{!item.subMenu}">
			<li>{!item.label}</li>
			<ul>
				<aura:iteration items="{!item.subMenu}" var="subItem">
					<li><a data-menu-item-id="{!subItem.id}" href="">{!subItem.label}</a></li>
				</aura:iteration>
			</ul>
			<aura:set attribute="else">
				<li><a data-menu-item-id="{!item.id}" href="">{!item.label}</a></li>
			</aura:set>
			</aura:if>
		</aura:iteration>
	</ul>
</aura:component>
```

Here’s an example custom theme layout component that uses a custom Navigation Menu that includes the `forceCommunity:appLauncher` component. The custom Navigation Menu is provided by the custom component `c:CustomNavMenu` for this example.

```xml
<aura:component implements="forceCommunity:themeLayout" access="global" description="Sample Custom Theme Layout">
    <aura:attribute name="search" type="Aura.Component[]" required="false"/>
    <aura:attribute name="profileMenu" type="Aura.Component[]" required="false"/>
    <aura:attribute name="navBar" type="Aura.Component[]" required="false"/>
    <aura:attribute name="newHeader" type="Aura.Component[]" required="false"/>
    <div>
        <div class="searchRegion">
            {!v.search}
        </div>
        <div class="profileMenuRegion">
            {!v.profileMenu}
        </div>
        <div class="navigation">
            <c:CustomNavMenu/>
        </div>
        <div class="newHeader">
            {!v.newHeader}
        </div>
        <div class="mainContentArea">
            {!v.body}
        </div>
    </div>
</aura:component>
```



**Specifications**



