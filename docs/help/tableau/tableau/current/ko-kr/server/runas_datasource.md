---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bdb18fe053c163168d4610879a7877daeaf99c150e0c730dd1ac1a13e9b12e3d
title: 데이터 원본 연결 설정 구성
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/runas_datasource.md
canonical_url: https://help.tableau.com/current/server/ko-kr/runas_datasource.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4dc3d669763a9373e0d7e5d05ea5239c4d25c4756768e548dba1b26e842e832c
description: Configure data source connection settings for Windows-authenticated data.
---
[주요 콘텐츠로 건너뛰기](#main-content)

# 데이터 원본 연결 설정 구성

사용자가 액세스 중인 통합 문서가 Windows 인증된 라이브 데이터 원본에 연결할 때 사용자를 자동으로 인증하려면 Windows 인증 사용 옵션이 선택된 Tableau 데이터 연결을 구성합니다.

<table class="Simple" style="border-top: none; border-bottom: none; border-left: none; border-right: none;"><colgroup><col title="1" style="width: 47;"><col title="2" style="width: 5;"><col title="3" style="width: 48;"></colgroup><thead><tr><th style="border-bottom: none; border-right: none; border-top: none; border-left: none;">Windows 인증</th><th style="border-bottom: none; border-left: none; border-right: none; border-top: none;">&nbsp;</th><th style="border-bottom: none; border-left: none; border-top: none; border-right: none;">사용자 이름 및 비밀번호</th></tr></thead><tbody><tr><td style="border-top: none; border-bottom: none; border-right: none; border-left: none;">서버의 '서비스 계정' 서비스 계정으로 인증합니다.</td><td style="border-top: none; border-bottom: none; border-left: none; border-right: none;">&nbsp;</td><td style="border-top: none; border-bottom: none; border-left: none; border-right: none;">각 Tableau Server 사용자에게 데이터베이스 자격 증명을 입력하라는 메시지가 표시됩니다.</td></tr><tr><td style="border-top: none; border-right: none; border-bottom: none; border-left: none;"><img src="https://help.tableau.com/current/server/ko-kr/Img/auth1.png" style="text-align: left;" alt="Microsoft SQL Server에 로그인하여 인증을 수행하기 위한 빈 필드가 있는 대화 상자입니다."></td><td style="border-top: none; border-left: none; border-right: none; border-bottom: none;">&nbsp;</td><td style="border-top: none; border-left: none; border-bottom: none; border-right: none;"><img src="https://help.tableau.com/current/server/ko-kr/Img/auth2.png" style="text-align: left;" alt="Microsoft SQL Server에 로그인하여 인증을 받기 위해 사용자 이름 및 비밀번호를 입력하는 대화 상자입니다."></td></tr></tbody></table>

'서비스 계정' 서비스 계정이 조직의 사용자를 대신하여 데이터에 액세스하는 방법을 이해하는 것이 중요합니다. 일부 경우 사용자가 실수로 자신의 사용자 계정에 명시적으로 사용 권한이 부여되지 않은 데이터에 액세스할 수 있습니다. 사용자에게 '서비스 계정' 서비스 계정으로 데이터에 액세스하도록 허용하기 전에 ['서비스 계정' 서비스 계정으로 데이터 액세스](https://help.tableau.com/current/server/ko-kr/runas_access.htm)를 검토하십시오.