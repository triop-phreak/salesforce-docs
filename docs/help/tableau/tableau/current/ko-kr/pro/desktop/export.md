---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3a99088307c1f3080bd2789f0b9d6633deaae5932c9dd18f77c5e65be09153c6
title: 뷰 및 통합 문서 다운로드
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/pro/desktop/export.md
canonical_url: https://help.tableau.com/current/pro/desktop/ko-kr/export.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ec415211c56ff1013d512017eeb0b9439191302235a81bc6a596a5514fe222c9
description: Download views and workbooks as an image, PDF, CSV, PowerPoint, and other formats on Tableau Cloud or Tableau Server.
products:
  - Tableau Cloud
  - Tableau Server
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 뷰 및 통합 문서 다운로드

**참고:** 뷰를 다운로드하는 대신 다른 형식의 뷰에 연결하려면 [뷰의 PNG, PDF 또는 CSV에 연결](https://help.tableau.com/current/pro/desktop/ko-kr/link_view.htm)을 참조하십시오.Tableau Desktop을 사용하는 경우에는 [뷰 내보내기](https://help.tableau.com/current/pro/desktop/ko-kr/save_export_image.htm) 및 [데이터 내보내기](https://help.tableau.com/current/pro/desktop/ko-kr/save_export_data.htm)를 참조하십시오.

1. Tableau Cloud 또는 Tableau Server의 뷰 상단에서 다운로드를 클릭합니다.또는 페이지에 다운로드 단추 ![사각형 위에 아래쪽을 향한 화살표가 그려진 다운로드 아이콘입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/download_icon.png)가 나타나는 경우 클릭합니다.
    
    ![다운로드 형식을 선택할 수 있는 옵션이 있는 다운로드 아이콘입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/export1_92.png)
2. 다운로드 형식을 선택합니다.
    
    **참고:** 사용 가능한 다운로드 형식은 Tableau 콘텐츠 소유자 및 사이트 관리자가 부여한 사용 권한에 따라 달라집니다.
    
    ![PowerPoint 다운로드 옵션이 하이라이트된 다운로드의 상황에 맞는 메뉴입니다.](/tableau/current/ko-kr/pro/desktop/ko-kr/Img/export_pp_online2.png)
    
    - **이미지**: 뷰의 이미지를 .png 형식으로 다운로드합니다.현재 Tableau에 적용된 모든 필터, 매개 변수 또는 선택 항목이 다운로드된 이미지에 반영됩니다.확장 프로그램 또는 Pulse 개체가 포함된 뷰의 경우 [확장 프로그램 및 Pulse 개체가 있는 뷰 내보내기](#Exportin)를 참조하십시오.
    - **데이터**: 브라우저 창에 새 탭이 열리고 요약 및 세부 정보 형식으로 뷰의 데이터가 표시됩니다.데이터를 쉼표로 구분된 값(.csv) 파일로 다운로드할 수 있습니다.
        
        대시보드에서 다운로드하는 경우 원하는 데이터가 있는 특정 시트를 먼저 클릭합니다.
    - **크로스탭**: 다운로드 옵션을 선택할 수 있는 대화 상자를 엽니다.대시보드가 표시된 경우 대시보드에서 다운로드할 시트를 선택합니다.형식 선택에서 .csv 또는 Microsoft Excel .xlsx를 선택합니다.
        
        대시보드의 경우 숨겨진 시트를 포함한 모든 시트가 나열됩니다.
        
        현재 Tableau에 적용된 모든 필터, 매개 변수 또는 선택 항목이 다운로드된 크로스탭에 반영됩니다.
    - **PDF**: 다운로드 옵션을 선택할 수 있는 대화 상자를 엽니다.**포함**에서 다운로드하려는 통합 문서 부분을 선택합니다.이 뷰, 통합 문서 또는 대시보드의 특정 시트 또는 모두 선택을 선택합니다.배율을 선택하여 PDF의 이미지 형태를 제어합니다.용지 크기 및 방향을 선택합니다.
        
        대시보드를 PDF 형식으로 다운로드하는 경우 웹 페이지 개체가 포함되지 않습니다.
    - **PowerPoint**: 선택한 시트를 PowerPoint 프레젠테이션의 개별 슬라이드에 대한 이미지로 다운로드합니다.탭이 없는 뷰의 경우 현재 표시된 콘텐츠만 선택할 수 있습니다.그러나 이 통합 문서의 특정 시트를 선택하면 대시보드에 표시할 수 있는 숨겨진 시트를 선택할 수 있습니다.스토리 시트를 선택하면 모든 스토리 포인트가 별도의 슬라이드로 내보내집니다.
        
        현재 Tableau에 적용된 모든 필터, 매개 변수 또는 선택 항목이 내보낸 프레젠테이션에 반영됩니다.생성된 PowerPoint 파일에는 통합 문서 이름과 파일이 생성된 날짜를 포함하는 제목 슬라이드가 포함됩니다.제목은 Tableau Cloud 또는 Tableau Server에서 통합 문서를 여는 하이퍼링크입니다.
    - **Tableau 통합 문서**: Tableau Desktop에서 열 수 있는 통합 문서를 다운로드합니다.(다른 방법으로, Tableau Desktop에서 서버 > 통합 문서 열기를 선택할 수 있습니다.)
        
        다른 버전의 Tableau에서 통합 문서를 다운로드하거나 통합 문서를 현재 버전으로 유지하는 옵션이 있습니다.예를 들어 통합 문서를 Tableau Desktop2022.2에서 열어야 하는 경우 Tableau 2022.2를 선택합니다.버전 호환성에 대한 자세한 내용은 [통합 문서를 이전 버전과 호환되게 만들기](https://help.tableau.com/current/pro/desktop/ko-kr/publish_version_compatibility.htm)를 참조하십시오.
        
        통합 문서 및 뷰를 다운로드할 때 .twb 또는 .twbx 파일의 콘텐츠는 일반 텍스트로 저장됩니다.데이터에 의미 있는 단서가 될 수 있는 필터 값을 비롯한 모든 데이터는 파일을 여는 모든 사용자가 읽을 수 있습니다.

## 확장 프로그램 및 Pulse 개체가 있는 뷰 내보내기

Tableau 버전 2026.1부터 Tableau Cloud의 이미지 내보내기에 비주얼리제이션 확장 프로그램, 대시보드 확장 프로그램 및 Pulse 대시보드 개체(이미지 다운로드, 구독 및 REST API 내보내기 포함)가 지원됩니다.이러한 개체의 PDF 및 PowerPoint 내보내기는 지원되지 않으며 빈 상태로 표시될 수도 있습니다.

### 내보내기 대상

- **Tableau Cloud:** Tableau의 신뢰할 수 있는 확장 프로그램 및 Pulse 개체만 내보내기에 포함됩니다.네트워크 지원 확장 프로그램은 렌더링되지 않습니다.
- **Tableau Server:** 내보내기에는 네트워크 지원 확장 프로그램, 웹 페이지 개체 및 웹 이미지 개체를 비롯하여 조직의 네트워크 정책에 따라 웹 콘텐츠 스냅샷 서비스를 통해 액세스할 수 있는 콘텐츠가 포함됩니다.Pulse 개체는 지원되지 않습니다.
- Tableau Desktop: 이미지 내보내기는 대시보드 확장 프로그램을 지원하지만 비주얼리제이션 확장 프로그램은 지원하지 않습니다.

### 렌더링 상태 및 작성

- 내보내기에는 게시된 상태 또는 저장된 사용자 지정 뷰가 반영됩니다.수동으로 선택한 항목이나 일시적으로 하이라이트한 항목은 유지되지 않습니다.
- 웹 작성에서는 이러한 개체가 다운로드에 표시되려면 통합 문서를 저장해야 합니다.

### Tableau Server의 향상된 이미지 내보내기

Tableau 버전 2026.3.1부터 Tableau Server에는 Windows 및 Linux 모두에서 웹 렌더링 콘텐츠가 포함된 뷰를 이미지로 내보내기 위한 웹 콘텐츠 스냅샷 서비스가 포함됩니다.

- **작동 방식:** 레거시 내보내기에서 캡처할 수 없는 웹 렌더링 콘텐츠가 뷰에 포함된 경우 서비스는 서버 클라이언트로 뷰를 로드하고 스냅샷 이미지(PNG)를 생성합니다.
- **네트워크 경계:** Tableau Server에서 이 서비스는 조직의 네트워크 정책 및 방화벽 설정을 따릅니다.
- **TSM 컨트롤:** 기본적으로 인스턴스 하나가 실행됩니다.여러 노드로 확장하거나 서비스를 사용 중지하여 레거시 내보내기만 사용할 수 있습니다.

**참고:** 대량의 데이터를 다운로드하면 서버 성능이 저하되거나 성공적으로 완료되지 못할 수 있습니다.대량 내보내기 작업을 실행하거나 복잡한 뷰에서 내보내기를 생성하는 경우 출력을 확인하십시오.