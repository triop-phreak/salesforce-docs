---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: efaf6e0be81ff27178e43b4211f5f8f724795696d647df52aef3524c189ca938
title: 서버 사용자 지정
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server-linux/customize.md
canonical_url: https://help.tableau.com/current/server-linux/ko-kr/customize.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 47118ee36692957e4cedd1808971361005568bb626f71481c3bb74395e11cf0b
description: Customize Tableau Server web pages with your company name, logos, language, and locale.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 서버 사용자 지정

Tableau Server 웹 페이지를 사용자 지정하여 회사 또는 그룹에 맞게 개인 설정할 수 있습니다. 다음과 같은 사용자 지정을 수행할 수 있습니다.

- 브라우저 탭, 도구 설명 및 메시지에 나타나는 서버 이름을 변경합니다.
- 웹 환경에 나타나는 로고를 변경합니다.
    
    자세한 내용은 [tsm customize](https://help.tableau.com/current/server-linux/ko-kr/cli_customize.htm)를 참조하십시오.
- 웹 환경에 사용되는 언어 및 뷰에 사용되는 로캘을 설정합니다. 자세한 내용은 [Tableau Server 언어 및 로캘](https://help.tableau.com/current/server-linux/ko-kr/lang_intro.htm)을 참조하십시오.
- Tableau Server 및 Tableau Server에 연결하는 클라이언트 컴퓨터에 사용자 지정 글꼴을 설치합니다. 자세한 내용은 [Tableau Server에서 사용자 지정 글꼴 사용](https://help.tableau.com/current/server-linux/ko-kr/customize_fonts.htm)을 참조하십시오.
- 서버 로그인 페이지에 사용자 지정 메모를 추가할 수 있습니다. 텍스트는 로그인 설정에서 추가할 수 있습니다. 필요한 경우 URL을 추가하여 텍스트를 링크로 만들 수 있습니다. 이 메모는 사용자가 로그인 오류를 수신하는 경우에도 표시됩니다.
    
    사용자 지정 메모는 Tableau Mobile에 표시되지 않습니다. Tableau Server에 [ID 풀](https://help.tableau.com/current/server-linux/ko-kr/identity_pools.htm)이 구성된 경우 로그인 사용자 지정 노트는 Tableau Server 방문 페이지의 모든 로그인 옵션 아래와 초기 풀(TSM 구성됨) 사용자가 사용자 이름과 비밀번호를 입력하는 페이지에 표시됩니다.
    
    사용자 지정 메모를 설정하려면 Tableau Server의 사이트에 로그인합니다. 왼쪽 탐색 패널의 드롭다운 사이트 목록에서 모든 사이트 관리를 선택합니다. 설정을 선택하고 메시지를 로그인 사용자 지정에 추가합니다.
    
    자세한 내용은 [서버 설정(일반 및 사용자 지정)](https://help.tableau.com/current/server-linux/ko-kr/maintenance_set.htm#SignInCustom)을 참조하십시오.
- 홈 페이지의 시작 배너에 모든 서버 사용자가 볼 수 있는 사용자 지정 메시지를 추가합니다. 사용자 지정 메시지는 최대 240자의 텍스트와 하이퍼링크, 단락 나누기 하나를 포함할 수 있습니다. 또한 관리자는 서버의 기본 Tableau 시작 배너를 사용하지 않도록 설정할 수 있습니다.
    
    사용자 지정 시작 배너를 설정하려면 Tableau Server에서 사이트에 로그인합니다. 왼쪽 탐색 패널의 드롭다운 사이트 목록에서 모든 사이트 관리를 선택합니다. 설정을 선택한 다음 사용자 지정 페이지로 이동합니다.

관리자 및 프로젝트 리더는 축소판 뷰에서 프로젝트에 대한 이미지를 추가할 수도 있습니다. 자세한 내용은 [프로젝트 이미지 추가](https://help.tableau.com/current/server-linux/ko-kr/custom_projectimage.htm)를 참조하십시오.

## 이 섹션의 다른 문서