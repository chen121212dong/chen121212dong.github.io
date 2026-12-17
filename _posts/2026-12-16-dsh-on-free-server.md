---
layout: post
title: 在免费服务器上装 DSH，用手机远程写代码
date: 2026-12-16
categories: [技术]
tags: [DSH, SSH, 手机开发]
---

手头有一台免费的云服务器（InstaBox 的免费档，4 核 8G），一直想把它用起来。最近在上面装了 DSH（DeepSeek Harness），配合手机上的 App，可以直接远程连到服务器上写代码、跑命令，记录一下配置过程和踩的坑。

## 服务器端

服务器系统自带的 Node 版本太旧，DSH 跑不起来，所以单独装了一份 Node 24 放在用户目录下，不动系统环境：

```bash
# Node 24 解压到 ~/.local/node24
# DSH 全局安装到 ~/.local
npm install -g @deepseek-ai/dsh
```

然后写了一个启动脚本，启动前先把 PATH 切到 Node 24，再拉起 DSH 的 Web 服务：

```bash
#!/bin/bash
export PATH="$HOME/.local/node24/bin:$HOME/.local/bin:$PATH"
exec dsh web --no-open
```

代码统一放在 `/data/home/code` 目录下，App 连上后默认进这个目录。

## 手机端连接

这台服务器的 SSH 比较特殊：没有密码，也不用私钥，而是用一个 token 当用户名登录。App 里的填法：

- 主机：`ssh.instabox.sh`
- 端口：`2222`
- 用户名：控制台里生成的 SSH token（`ibssh_` 开头的那串）
- 登录方式：密码，密码随便填一个（服务器根本不验密码，App 不让留空才填的）
- 启动命令：启动脚本的完整路径
- 工作目录：`/data/home/code`

## 踩的两个坑

**坑一：用户名填了完整地址。** 控制台给的连接信息长得像 `ibssh_xxxx@ssh.instabox.sh`，我一开始把整串都填进了用户名，一直认证失败。后来才反应过来，`@` 后面是主机名，用户名只能填 `@` 前面的 token 部分。

**坑二：服务器暂停后 SSH 连不上。** 免费档空闲 30 分钟会自动暂停，而且 SSH 连接本身唤不醒它，必须先去控制台点 Resume 恢复，再回 App 连接。第一次连不上还以为是配置错了，查了半天。

## 小结

连上之后体验还不错，手机上就能看代码、改文件、跑命令。免费服务器的限制主要是会暂停、单次运行时长有上限，拿来学习和写小项目完全够用。后面打算在这个环境里写点小脚本，顺便把过程都记在这个博客里。
