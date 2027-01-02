---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1028c230609aaa3540a4f90b01925781efc95b115090f66a5e350a32f52f7ee2
title: 대시보드 확장 프로그램 사용
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/public/desktop/dashboard_extensions.md
canonical_url: https://help.tableau.com/current/public/desktop/ko-kr/dashboard_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a47afb01fbba91cd503019b4234db6072f7d9767d5d3cc7ed8518cd3a18612df
description: Add and configure dashboard extensions to expand dashboards with third-party web applications.
products:
  - Tableau Cloud
  - Tableau Server
  - Tableau Desktop
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 대시보드 확장 프로그램 사용

확장 프로그램을 사용하면 고유한 기능을 대시보드에 추가하거나 Tableau 외부 응용 프로그램과 직접 통합할 수 있습니다.확장 프로그램은 간단히 추가할 수 있습니다. 다른 대시보드 개체와 마찬가지로 대시보드 레이아웃에 포함하면 됩니다.

확장 프로그램은 타사 개발자가 만든 웹 응용 프로그램을 통해 대시보드 기능을 확장합니다.자체 확장 프로그램을 만들려는 개발자의 경우 GitHub에서 [Tableau 확장 프로그램 API 설명서](https://tableau.github.io/extensions-api/)를 참조하십시오.

**참고**: Tableau 관리자는 [Tableau Desktop](https://help.tableau.com/current/desktopdeploy/ko-kr/desktop_deploy_setting_changes.htm#dashboard_extensions), [Tableau Server](https://help.tableau.com/current/server/ko-kr/dashboard_extensions_server.htm) 및 [Tableau Cloud](https://help.tableau.com/current/online/ko-kr/dashboard_extensions_server.htm)에 대해 대시보드 확장 프로그램의 사용을 해제할 수 있습니다.

## 대시보드에 확장 프로그램 추가

1. Tableau 통합 문서에서 대시보드 시트를 엽니다.
2. 개체 섹션에서 확장 프로그램을 대시보드로 끌어옵니다.
    
    ![대시보드에 확장 프로그램을 추가하는 방법을 보여주는 화살표입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/dashboard_extension_add.png)
3. "확장 프로그램 추가" 대화 상자에서 다음 중 하나를 수행합니다.
    
    - 확장 프로그램을 검색하여 선택합니다.
    - 로컬 확장 프로그램 액세스를 클릭하고 이전에 다운로드한 .trex 파일로 이동합니다.
4. 메시지가 표시되면 통합 문서의 데이터에 대한 대시보드 확장 프로그램 액세스를 허용하거나 거부합니다.자세한 내용은 [데이터 보안, Tableau의 신뢰할 수 있는 확장 프로그램 및 네트워크 지원 확장 프로그램](#Data)을 참조하십시오.
    
    액세스를 허용하는 경우 화면상의 지침에 따라 확장 프로그램을 구성합니다.
    
    **참고:** Tableau Server 또는 Tableau Cloud를 사용하는 경우 확장 프로그램 개체는 인쇄, PDF 및 대시보드 이미지(구독 이메일의 이미지 포함)에서 빈 상태로 표시됩니다.

### 대시보드 확장 프로그램 구성

일부 대시보드 확장 프로그램에서는 기능을 사용자 지정할 수 있는 구성 옵션을 제공합니다.

1. 대시보드에서 확장 프로그램을 선택하고 오른쪽 위의 드롭다운 메뉴에서 구성을 선택합니다.
2. 화면상의 지침에 따라 확장 프로그램을 구성합니다.
    
    ![대시보드에서 확장 프로그램을 구성하기 위한 상황에 맞는 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/dashboard_extension_configure.png)

### 대시보드 확장 프로그램 다시 로드

대시보드 확장 프로그램이 응답하지 않는 경우 다시 로드해야 할 수 있습니다. 다시 로드는 브라우저에서 웹 페이지를 새로 고치는 것과 유사합니다.

1. 대시보드에서 확장 프로그램을 선택하고 오른쪽 위의 드롭다운 메뉴에서 다시 로드를 선택합니다.
    
    대시보드 확장 프로그램이 새로 고쳐지고 원래 상태로 설정됩니다.
2. 확장 프로그램을 다시 로드해도 사용 가능한 상태로 돌아가지 않는 경우 대시보드에서 확장 프로그램을 제거하고 다시 추가해 보십시오.

## 데이터 보안, Tableau의 신뢰할 수 있는 확장 프로그램 및 네트워크 지원 확장 프로그램

확장 프로그램은 다음 두 표준으로 제공되는 웹 응용 프로그램입니다.

- _Tableau의 신뢰할 수 있는 확장 프로그램_은 Tableau에서 관리하는 호스트에서 특별히 검토되고 배포됩니다.여기에는 Tableau에서 개발 및 관리하는 확장 프로그램, Tableau Exchange 파트너가 작성하고 Tableau의 확장 프로그램 검토 및 호스트 서비스를 통해 배포된 확장 프로그램, 그리고 레거시 샌드박스형 확장 프로그램 호스트 내의 확장 프로그램이 포함됩니다.
- _네트워크 지원 확장 프로그램_은 타사 호스트에서 호스팅됩니다.이러한 확장 프로그램을 통해 개발자는 Tableau의 중재 없이 확장 프로그램 배포를 관리할 수 있습니다.여기에는 파트너가 직접 관리하여 더 나은 프로덕션을 지원하는 확장 프로그램, 로컬 네트워크 내에서 호스팅 및 배포되는 확장 프로그램, Tableau 외부 타사 서비스와의 통신이 필요한 확장 프로그램이 포함됩니다.

네트워크 지원 확장 프로그램을 허용하기 전에 해당 확장 프로그램을 호스팅하는 웹 사이트 및 개발자를 신뢰할 수 있는지 확인해야 합니다.

기본적으로 확장 프로그램은 HTTPS 프로토콜을 사용하며, 이는 데이터 송수신을 위한 암호화된 채널을 보장하며 어느 정도 개인 정보 보호 및 보안을 제공합니다.대시보드 확장 프로그램 사용 시 데이터 보안에 대한 자세한 내용은 [확장 프로그램 보안 - 배포를 위한 최상의 방법](https://help.tableau.com/current/server/ko-kr/security_extensions.htm)을 참조하십시오.

### 네트워크 지원 확장 프로그램 허용 또는 거부

기본적으로 네트워크 지원 확장 프로그램은 실행 권한을 요청해야 합니다.이 사용 권한 대화 상자는 해당 확장 프로그램이 호스팅되는 타사 서버에 대한 정보와 해당 확장 프로그램에 필요한 데이터 액세스 수준을 제공합니다.확장 프로그램 실행을 허용하기 전에 이 정보를 검토하는 것이 좋습니다.

확장 프로그램은 일반적으로 뷰에 표시되는 데이터에 액세스합니다.확장 프로그램이 '전체 데이터 액세스'를 요청할 때 통합 문서에서 보다 심층적인 데이터 액세스를 요청할 수 있습니다.여기에는 전체 기초 데이터에 대한 액세스, 데이터 원본의 테이블 및 필드 이름, 데이터 원본 연결에 대한 정보가 포함될 수 있습니다.통합 문서에서 확장 프로그램 실행을 허용하기 전에 확장 프로그램 사용 권한 대화 상자에 명시된 정보를 검토하고 확장 프로그램의 실행 및 이러한 데이터 액세스를 허용할지, 아니면 거부할지를 결정해야 합니다.

전체 데이터 액세스 권한이 필요한 확장 프로그램이 포함된 대시보드를 볼 때 이러한 액세스가 거부되면 확장 프로그램 대신 메시지가 표시됩니다.확장 프로그램을 신뢰하고 사용하려는 경우 사용 권한을 재설정하고 확장 프로그램의 실행을 허용하십시오.

![대시보드에서 확장 프로그램의 사용 권한을 재설정하기 위한 상황에 맞는 메뉴입니다.](/tableau/current/ko-kr/public/desktop/ko-kr/Img/dashboard_extension_reset_perms.png)

1. 대시보드에서 확장 프로그램을 선택하고 오른쪽 위의 드롭다운 메뉴에서 사용 권한 재설정을 선택합니다.
2. 허용을 클릭하여 확장 프로그램의 실행 및 데이터 액세스를 허용하거나 거부를 클릭하여 확장 프로그램의 실행을 차단합니다.

### Tableau Desktop에서 JavaScript를 사용하도록 설정했는지 확인

대시보드 확장 프로그램은 Tableau 확장 프로그램 API 라이브러리(JavaScript 라이브러리)를 사용하여 데이터와 상호 작용합니다.확장 프로그램을 사용하려면 대시보드 보안 설정에서 JavaScript를 사용하도록 설정해야 합니다.

도움말 > 설정 및 성능 > 대시보드 웹 뷰 보안 설정 > JavaScript 사용을 선택합니다.

## Tableau Cloud 또는 Tableau Server에서 확장 프로그램 실행

Tableau Desktop에서 게시하거나 Tableau Cloud 및 Tableau Server의 웹 작성 모드에서 직접 게시한 통합 문서에 확장 프로그램을 추가할 수 있습니다.Tableau 관리자는 사이트에서 확장 프로그램이 실행되는 것을 허용하고 네트워크 지원 확장 프로그램을 허용 목록에 추가해야 합니다.관리자는 테스트를 완료하고 신뢰할 수 있는 확장 프로그램만 허용해야 합니다.

Tableau Cloud 또는 Tableau Server에서 대시보드 확장 프로그램을 사용하려는 경우 관리자에게 [Tableau Cloud에서 대시보드 확장 프로그램 관리](https://help.tableau.com/current/online/ko-kr/dashboard_extensions_server.htm) 또는 [Tableau Server에서 대시보드 확장 프로그램 관리](https://help.tableau.com/current/server/ko-kr/dashboard_extensions_server.htm)를 알려 주십시오.

### 확장 프로그램에 통합 문서 또는 뷰에 액세스할 수 있는 사용 권한이 있는지 확인

확장 프로그램을 포함하는 통합 문서를 게시하는 경우 확장 프로그램이 뷰의 가시적 데이터에 액세스할 수 있는지 확인해야 합니다.가시적 데이터를 요약 데이터라고도 합니다.Tableau Server 또는 Tableau Cloud에서 이 액세스 권한을 부여하려면 통합 문서 또는 뷰에서 요약 데이터 다운로드 권한을 허용해야 합니다.확장 프로그램은 사용자의 데이터를 다운로드하지 않습니다.확장 프로그램은 뷰의 데이터와 상호 작용할 수 있는 사용 권한만 필요합니다.

통합 문서를 게시할 때 시트를 탭으로 표시하도록 선택했는지 여부에 따라 통합 문서 수준이나 뷰 수준에서 요약 데이터 다운로드 권한을 설정할 수 있습니다.시트가 탭으로 표시되지 않는 경우 뷰 수준에서 사용 권한을 설정해야 합니다.

통합 문서 또는 뷰를 Tableau Public에 게시하는 경우 가시적 데이터에 대한 액세스 권한도 확장 프로그램에 필요합니다.사용 권한을 부여하려면 '설정'을 열고 액세스 허용을 선택하면 됩니다.

### 샌드박스형 확장 프로그램이 지원되는 웹 브라우저

샌드박스형 확장 프로그램은 Internet Explorer 11을 제외한 [Tableau Server](https://www.tableau.com/ko-kr/products/techspecs#server) 및 [Tableau Cloud](https://www.tableau.com/ko-kr/products/techspecs#online)를 지원하는 모든 브라우저에서 실행됩니다.

### 샌드박스형 확장 프로그램이 지원되는 Tableau Server 버전

샌드박스형 확장 프로그램은 Tableau Server 2019.4 이상에서 사용할 수 있습니다.

## 타사 및 Tableau 파트너가 작성한 대시보드 확장 프로그램에 대한 지원 받기

Tableau 파트너가 작성한 확장 프로그램 및 타사 확장 프로그램은 Tableau에서 직접 지원하지 않습니다.그러나 도움이 필요한 경우 몇 군데에서 추가 정보를 찾을 수 있습니다.

- Tableau Exchange의 일부 파트너 페이지에는 사용자에게 도움이 되는 직접적인 **지원** 링크가 있습니다.
- Tableau Exchange의 **개발자 웹 사이트** 링크를 통해 확장 프로그램 작성자에게 문의할 수 있습니다.

확장 프로그램 API에 대한 질문이 있는 경우 개발자는 [DataDev Slack Channel](https://tableau-datadev.slack.com/archives/CHJ9BHKG9)을 통해 질문을 공유하고 도움을 요청하거나 확장 프로그램 API에 대한 [문제를 GitHub에서 제출](https://github.com/tableau/extensions-api/issues)하는 것이 좋습니다.