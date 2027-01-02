---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 499427ea7cb3ce80bc6889fca488540824ded314166663411ad705cf3cd0d8b8
title: Tableau Desktop에서 다른 응용 프로그램으로 뷰 내보내기
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/save_export_image.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/save_export_image.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 459abc9653aa4425e5c77954c180e24d10ee399b27fe2adb90a1125b3d2d56cf
description: Export views from Tableau Desktop as images, PowerPoint, or PDF.
products:
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# Tableau Desktop에서 다른 응용 프로그램으로 뷰 내보내기

뷰 및 통합 문서를 Tableau Desktop에서 프레젠테이션, 보고서 또는 웹 페이지로 가져오는 다양한 방법이 있습니다.

**참고:** Tableau Cloud 또는 Tableau Server를 사용하는 경우 [뷰 및 통합 문서 다운로드](https://help.tableau.com/current/pro/desktop/ko-kr/export.htm)와 [뷰의 PNG, PDF 또는 CSV에 연결](https://help.tableau.com/current/pro/desktop/ko-kr/link_view.htm)이 대신 표시됩니다.

## 뷰를 이미지로 복사

빠르게 개별 뷰를 이미지로 복사하고 Microsoft Word 또는 Excel과 같은 다른 응용 프로그램에 붙여 넣을 수 있습니다. Tableau Desktop을 macOS에서 사용하는 경우 TIFF(Tagged Image File Format) 이미지가 클립보드에 복사됩니다. Windows에서는 BMP(Bitmap) 이미지가 복사됩니다.

1. 워크시트 > 복사 > 이미지를 선택합니다.
2. 이미지 복사 대화 상자에서 이미지에 포함할 요소를 선택합니다. 뷰에 범례가 포함된 경우 이미지 옵션에서 범례 레이아웃을 선택합니다.
3. 복사를 클릭합니다.
4. 대상 응용 프로그램을 열고 클립보드의 이미지를 붙여 넣습니다.

## 뷰를 이미지 파일로 내보내기

재사용할 수 있는 이미지 파일을 만들려면 뷰를 복사하는 대신 내보냅니다. macOS 또는 Windows에서 BMP, JPEG, PNG 또는 SVG 이미지 파일 형식을 선택할 수 있습니다. 그러나 SVG는 Tableau 글꼴(Tableau Regular, Tableau Semibold 등)을 유사한 글꼴로 대체합니다.

1. 워크시트 > 내보내기 > 이미지를 선택합니다.
2. 이미지 내보내기 대화 상자에서 이미지에 포함할 요소를 선택합니다. 뷰에 범례가 포함된 경우 이미지 옵션에서 범례 레이아웃을 선택합니다.
3. 저장을 클릭합니다.
4. 이미지 저장 대화 상자에서 파일 위치, 이름 및 형식을 지정합니다. 그런 다음 저장을 클릭합니다.

## PowerPoint 프레젠테이션으로 내보내기

통합 문서를 Microsoft PowerPoint 형식으로 내보낼 경우 선택한 시트는 별도 슬라이드의 정적 PNG 이미지가 됩니다. 스토리 시트를 내보내면 모든 스토리 포인트가 별도의 슬라이드로 내보내집니다. 현재 Tableau에 적용된 모든 필터가 내보내진 프레젠테이션에 반영됩니다.

**팁:** PowerPoint용으로 대시보드를 최적화하려면 대시보드 탭에서 **크기** > 고정된 크기 > **PowerPoint(1600 x 900)**를 선택합니다.

통합 문서를 PowerPoint로 내보내려면:

1. **파일** > **PowerPoint로 내보내기**를 선택합니다.
2. 프레젠테이션에 포함할 시트를 선택합니다. (숨겨진 시트도 포함할 수 있습니다.)
    
    내보낸 PowerPoint 파일은 통합 문서의 파일 이름을 사용하며 제목 슬라이드에는 통합 문서 이름과 파일이 생성된 날짜가 명시되어 있습니다.

**팁**: **파일** > **페이지 설정**을 선택하여 개별 시트의 제목, 뷰, 범례 및 캡션을 표시하거나 숨깁니다. (표시 섹션의 이러한 옵션은 대시보드에서 사용할 수 없습니다.)

## PDF로 내보내기

Tableau 글꼴이 포함된 벡터 기반 파일을 만들려면 PDF로 인쇄합니다. 파일 > 페이지 설정 대화 상자를 사용하여 페이지 요소의 레이아웃을 사용자 지정한 후 파일 > PDF로 인쇄를 선택합니다. 자세한 지침은 [Tableau Desktop에서 뷰 인쇄](https://help.tableau.com/current/pro/desktop/ko-kr/printing.htm)를 참조하십시오.