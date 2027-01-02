---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e8c283a6888278b18e07028392f6e3ab32966c06a7f39c889544f621dee531d5
title: Vyerna Zooma och panorera, och Välj markeringar
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/public/desktop/inspectdata_pan_zoom.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/sv-se/inspectdata_pan_zoom.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 76632d2165ea8d71207c724960a900ecf9ef2dd3649b77558539100b92e9e3db
description: Zoom, pan, and select marks in a view using the view toolbar.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Vyerna Zooma och panorera, och Välj markeringar

I det övre vänstra hörnet av en vy kan du använda visningsverktygsfältet till att zooma in och ut, panorera i vyn och välja datamarkeringar.

![Visningsverktygsfältet.](/tableau/next/sv-se/public/desktop/sv-se/Img/viewtools_main.png)

## Visa eller dölja visningsverktygsfältet

**Tips!** Om du inte ser visningsverktygsfältet i Tableau Cloud eller Tableau Server ber du innehållsägaren att visa det med hjälp av dessa anvisningar. Eller så [använder du kortkommandon](https://help.tableau.com/v0.0/public/desktop/sv-se/shortcut.htm#Shortcuts_marks) för att zooma, panorera och välja markeringar.

När du hovrar över en kartvy visas visningsverktygsfältet som standard, men det går att ändra det. Se [Anpassa hur användare interagerar med din karta](https://help.tableau.com/v0.0/public/desktop/sv-se/maps_customize_interaction.htm) för mer information. Du kan även visa verktygsfältet i andra typer av vyer, som punkt- eller låddiagram.

1. Om du arbetar med en instrumentpanel väljer du den zon där du vill visa eller dölja verktygsfältet.
2. Välj Arbetsblad > Visa visningsverktygsfält på den översta menyn. Välj sedan något av följande alternativ:
    
    - Automatiskt visar verktygsfältet när du hovrar över en kartvy.
    - Visa vid hovring visar verktygsfältet när du hovrar över någon typ av vy.
    - Dölj visar inte verktygsfältet i den valda vyn. (För att förbättra användbarheten på mobila enheter visas verktygsfältet när användare interagerar med rullningsbara vyer eller flera val.)

**Tips:** I Tableau Desktop kan du snabbt aktivera och inaktivera verktygsfältet. Högerklicka någonstans i vyn och välj Visa visningsverktygsfält eller Dölj visningsverktygsfält.

## Zooma och panorera

I visningsverktygsfältet finns zoomkontroller och ett panoreringsverktyg som du kan använda för att se olika områden av en inzoomad vy.

### Zooma in och ut

I visningsverktygsfältet klickar du på knappen Zooma in ![Knappen Zooma in.](/tableau/next/sv-se/public/desktop/sv-se/Img/viewtools_zoomin.png) för att zooma in och på knappen Zooma ut ![Knappen Zooma ut.](/tableau/next/sv-se/public/desktop/sv-se/Img/viewtools_zoomout.png) för att zooma ut.

Om visningsverktygsfältet är dolt dubbelklickar du på vyn för att zooma in. För att zooma ut håller du inne Shift och dubbelklickar på vyn.

### Zooma på ett visst område

Du zoomar in på ett visst område i vyn genom att klicka på knappen Zoomområde ![Knappen Zoomområde.](/tableau/next/sv-se/public/desktop/sv-se/Img/viewtools_zoomarea.png) i visningsverktygsfältet och sedan dra i vyn.

Om visningsverktygsfältet är dolt håller du inne Ctrl + Shift (Windows) eller Kommando + Shift (macOS) för att använda verktyget Zoomområde.

### Återställa vyn

När du har zoomat in eller ut fixeras axlarna i vyn till ett visst intervall. Gör något av följande för att snabbt återställa axlarna så att de automatiskt zoomar vyn till alla dina data:

- I Tableau Desktop klickar du på knappen Återställ ![Återställningsknappen.](/tableau/next/sv-se/public/desktop/sv-se/Img/viewtools_reset.png) i visningsverktygsfältet.
- I Tableau Server eller Tableau Cloud klickar du på knappen Zoomstart ![Knappen Zoomstart.](/tableau/next/sv-se/public/desktop/sv-se/Img/viewtools_reset_web.png) i visningsverktygsfältet.

### Panorera en vy

Gör något av följande för att panorera:

- Håll inne Shift och dra sedan över vyn.
- I visningsverktygsfältet hovrar du över pilen, väljer verktyget Panorera ![Knappen Panorera.](/tableau/next/sv-se/public/desktop/sv-se/Img/viewtools_pan2.png) och drar sedan över vyn.

## Välja markeringar

Välj markeringar för att se information om dem i verktygstips. Du kan även snabbt visa underliggande data eller filtrera bort valda markeringar från en vy. Mer information finns i [Verktygstips](https://help.tableau.com/v0.0/public/desktop/sv-se/view_parts.htm#Tooltips).

När du väljer markeringar i vyn tonas alla andra markeringar ned för att framhäva valen. Ditt urval sparas med arbetsboken.

![Valda markeringar i en vy med andra markeringar nedtonade i visualiseringen.](/tableau/next/sv-se/public/desktop/sv-se/Img/highlightaction3.png)

### Välja enskilda eller flera markeringar

Du väljer en enskild markering genom att klicka på den. Du lägger till fler enskilda markeringar till ett val genom att hålla inne Ctrl-tangenten (Windows) eller Kommando-tangenten (macOS).

Du kan välja flera markeringar samtidigt genom att dra över vyn med verktygen Rektangulär, Radiell och Lasso från visningsverktygsfältet.

### Göra rektangulära markeringar

Med rektangulärverktyget väljer du markeringar inom en rektangel. Du använder rektangelverktyget genom att hovra över pilen i visningsverktygsfältet, klicka på knappen Rektangelverktyg ![Knappen Rektangelverktyg.](/tableau/next/sv-se/public/desktop/sv-se/Img/viewtools_rectanglebutton.png) och sedan dra över vyn.

**Obs!** Rektangulärverktyget är standardverktyget i de flesta vyer och kanske inte visas i visningsverktygsfältet. I sådant fall drar du helt enkelt över vyn för att använda rektangulärverktyget.

![Visningsverktygsfält med knappen Rektangelverktyg markerad.](/tableau/next/sv-se/public/desktop/sv-se/Img/viewtools_rectangle.png)

### Göra radiella markeringar

Med radialverktyget väljer du markeringar inom en cirkel. Du använder radialverktyget genom att hovra över pilen i visningsverktygsfältet, klicka på knappen Radialverktyg ![Knappen Radialverktyg.](/tableau/next/sv-se/public/desktop/sv-se/Img/viewtools_radialbutton.png) och sedan dra över vyn.

![Visningsverktygsfältet med knappen Radialverktyg markerad.](/tableau/next/sv-se/public/desktop/sv-se/Img/viewtools_radial.png)

Du kan även mäta avståndet i en kartvy med radialverktyget. Mer information finns i [Mäta avstånd mellan datapunkter och platser på en karta](https://help.tableau.com/v0.0/public/desktop/sv-se/maps_measure_distance.htm).

### Göra lassomarkeringar

Med lassoverktyget kan du välja flera markeringar genom att dra en form på frihand runt dem. Det här verktyget är smidigt att använda när du endast vill inkludera vissa markeringar och utesluta andra runt omkring dem.

Du använder lassoverktyget genom att hovra över pilen i visningsverktygsfältet, klicka på knappen Lassoverktyg ![Visningsverktygsfält med knappen Lassoverktyg markerad.](/tableau/next/sv-se/public/desktop/sv-se/Img/viewtools_lassobutton.png) och sedan dra en form på frihand runt de markeringar du vill välja.

![Knappen Lassoverktyg.](/tableau/next/sv-se/public/desktop/sv-se/Img/viewtools_lasso.png)