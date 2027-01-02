---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 593c1e227bb23d656a2118560bc3ebd58b98673d756843708fa205cca1eeb97c
title: 분석 확장 프로그램에 대한 연결 구성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/online/config_r_tabpy.md
canonical_url: https://help.tableau.com/current/online/ko-kr/config_r_tabpy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eaedd2a248417f0289928ab1425fc28a8d261c17410534774b317e2a4c684a7b
description: Configure analytics extension connections for R, Python, and Einstein Discovery in Tableau Cloud.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 분석 확장 프로그램에 대한 연결 구성

분석 확장 프로그램을 사용하면 R 및 Python과 같은 언어, Einstein Discovery, 다른 도구 및 플랫폼을 사용하여 통합 문서에서 Tableau 동적 계산을 확장할 수 있습니다. 이러한 설정 끝점을 사용하면 Tableau Cloud의 사이트에서 분석 확장 프로그램을 구성할 수 있습니다. 자세한 내용은 [분석 확장 프로그램 API](https://tableau.github.io/analytics-extensions-api/)를 참조하십시오.

사용자 시나리오와 Tableau Desktop 또는 웹 작성을 위한 분석 연결 구성에 대한 자세한 분석 내용은 _Tableau Desktop 및 웹 작성 도움말_에서 [분석 확장 프로그램에 식 전달](https://help.tableau.com/current/pro/desktop/ko-kr/r_connection_manage.htm)을 참조하십시오.

**참고:** 2021년 6월부터 동일한 유형의 확장 프로그램을 위한 다중 연결을 포함하여 사이트에 대한 여러 분석 확장 프로그램 연결을 만들 수 있습니다(현재 각 사이트에 대한 단일 Einstein Discovery 분석 확장 프로그램으로 제한되어 있음). 자세한 내용은 [Tableau Cloud 릴리스 정보](https://help.tableau.com/current/online/ko-kr/whatsnew_online.htm#2021-2-multiple-analytics-ext-per-TOLsite)을 참조하십시오.

이 항목에서는 분석 확장 프로그램에서 Tableau Cloud의 사이트를 구성하는 방법에 대해 설명합니다.

## 보안 요구 사항 및 구성

보안 강화를 위해 Tableau Cloud에서는 분석 확장 프로그램에 사용되는 외부 서비스에 대한 암호화된 채널과 인증된 액세스를 요구합니다.

### 인증서

분석 확장 프로그램을 위한 외부 서비스를 실행하는 서버는 신뢰할 수 있는 타사 CA(인증 기관)의 유효한 TLS/SSL 인증서로 구성되어야 합니다. Tableau Cloud는 자체 서명 인증서, 개인 PKI의 인증서 또는 설정된 타사 CA에서 신뢰하지 않는 인증서로 구성된 외부 서버와의 연결을 설정하지 않습니다.

### 허용 목록 방화벽 구성

많은 조직에서 네트워크 외부의 알려진 호스트에 대해 허용 목록 예외가 필요한 방화벽을 배포합니다. 이 시나리오에서는 두 Tableau Cloud IP 주소를 예외로 지정해야 합니다. 분석 확장 프로그램 서버에 대한 연결에 사용되는 Tableau Cloud IP 주소는 `44.224.205.196` 및 `44.230.200.109`입니다.

## 분석 확장 프로그램 설정 구성

1. 사이트 관리자로 Tableau Cloud에 로그인합니다.
2. 설정을 클릭합니다.
3. 설정 페이지에서 확장 탭을 클릭한 다음 분석 확장 프로그램까지 스크롤합니다.
4. 사이트에서 분석 확장 프로그램 사용을 선택합니다.
5. 새 연결 만들기를 클릭합니다.
6. 새 연결 대화 상자에서 추가할 연결 유형을 클릭한 다음 분석 서비스에 대한 구성 설정을 입력합니다.
    
    ![네 가지 연결 유형 선택 옵션인 TabPy, Einstein Discovery, RServe, 분석 확장 프로그램 API가 표시된 새 연결 대화 상자입니다.](/tableau/current/ko-kr/online/ko-kr/Img/analytics-extension-site-cx-type.png)
7. 구성해야 하는 옵션은 선택한 연결 유형에 따라 다릅니다.
    
    - Einstein Discovery 연결의 경우 사용을 클릭합니다.
    - TabPy, Rserve 및 분석 확장 프로그램 API 연결의 경우 다음 정보를 입력합니다.
        - 연결 이름: 연결하려는 서버 유형을 지정합니다. RSERVE는 Rserve 패키지를 사용하는 R 연결을 지원합니다. TABPY는 TabPy를 사용하는 Python 연결 또는 다른 분석 확장 프로그램 연결을 지원합니다.
        - SSL 필요: 분석 서비스에 대한 연결을 암호화하려면 이 옵션을 선택합니다. 호스트 이름 필드에 `HTTPS` URL을 지정한 경우 이 옵션을 선택해야 합니다.
        - 호스트 이름: 분석 서비스가 실행되고 있는 컴퓨터 이름 또는 URL을 지정합니다. 이 필드는 대/소문자를 구분합니다.
        - 포트: 서비스의 포트를 지정합니다.
        - 사용자 이름 및 비밀번호로 로그인: 분석 서비스에 인증하는 데 사용되는 사용자 이름 및 비밀번호를 지정하려면 이 옵션을 선택합니다.
    
    **중요:** 버전 2026.3.0부터 새로운 Rserve 연결은 기본적으로 TCP 대신 HTTP를 사용합니다.Rserve 연결을 TCP로 계속 구성할 수 있으며 현재 TCP 연결에 대한 사용 중단 날짜는 없지만 향후에는 사용 중단될 _예정_입니다.
    
    사용 중단 후에는 모든 Rserve 연결에 HTTP가 필요합니다.사용 중단 전에 기존 Rserve TCP 연결을 HTTP로 마이그레이션하는 것이 좋습니다.지금 마이그레이션하면 Rserve TCP가 완전히 사용 중단된 후 추가 변경을 수행할 필요가 없습니다.기존 Rserve 연결을 TCP에서 HTTP로 전환하는 방법에 대한 자세한 내용은 다음을 참조하십시오.
8. 저장을 클릭합니다.

### 분석 확장 프로그램 연결 편집 또는 삭제

구성을 편집하거나 삭제하려면 사이트의 확장 탭에서 분석 확장 프로그램으로 이동합니다.

![분석 확장 프로그램 옵션에서 편집 및 삭제 아이콘이 하이라이트되어 있습니다.](/tableau/current/ko-kr/online/ko-kr/Img/analytics-extension-edit-delete.png)

편집 또는 삭제 아이콘을 클릭하고 메시지에 따라 구성을 변경합니다.

## 스크립트 오류

Tableau에서는 분석 확장 프로그램을 사용하는 통합 문서가 Tableau Cloud에서 제대로 렌더링될지 여부를 확인할 수 없습니다. 필수 통계 라이브러리를 사용자 컴퓨터에서는 사용할 수 있지만 Tableau Cloud에서 사용 중인 분석 확장 프로그램 인스턴스에서는 사용할 수 없는 경우도 있습니다.

분석 확장 프로그램을 사용하는 뷰가 포함된 통합 문서를 게시하는 경우 경고가 표시됩니다.

이 워크시트에는 관리자가 외부 서비스 연결을 구성할 때까지 대상 플랫폼에서 볼 수 없는 외부 서비스 스크립트가 포함되어 있습니다.

## 이 섹션의 다른 문서