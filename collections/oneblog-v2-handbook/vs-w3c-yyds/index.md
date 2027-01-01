# OneBlog-v2相比w3c-yyds机构存在的不足

- [原文](https://oneblogv2.onedayxyy.cn/collections/oneblog-v2-handbook/vs-w3c-yyds/)
- 作者 One
- 发布于 2026-12-30

> 对照 w3c-yyds 架构目标，梳理 OneBlog-v2 当前在实时更新、Blob 绕路、主题层边界等方面的差距。

## OneBlog-v2相比w3c-yyds机构存在的不足

## 初始需求

```bash

问题:

王嘉祥大佬已经移植好的astro版  https://blog.jiaxiang.wang/     开源仓库：https://github.com/iWangJiaxiang/Astro-Theme-WonderShine 

能否把 这个开源博客  改造成 w3c yyds架构博客（https://public.w3c.cool/）

w3c yyds博客架构主要特色是：
应该是托管在eo, cnb, 可能也用到了eo makers，或者eo kv数据库，eo边缘函数或者云函数；
应该是支持ssr isr swr的；
且支持免构建 实时更新的（包括更新文章或者博客后台配置后，都是实时更新）；
且底层都是以md维护，可以存在任何位置（例如存在cnb仓库）；

根据w3c原作者的描述，见如下文章链接：
https://onedayxyy.cn/topics/kdspy （这个文章所在的目录都是描述该架构的，此架构原作者没开源，只是经常在微信群里分享了一些理念）

请实现。（可以在自己电脑/d/路径下 创建 OneBlog-v2目录，然后实现对应的需求，具体key可以从我本地几个目录里共用即可；代码与内容统一进私有仓 https://cnb.cool/onedayxyy/OneBlog-v2 ）


```

## astro & ssr-isr-swr-动态更新 yyds

```bash
实时动态更新  这个就吊打一切 什么构建呀 纯属浪费时间

那必须的 既解决体积问题 也解决更新时效问题 还解决构建时间额度问题
体积恒定 永远不会因为文章多而导致产物变大

产物小 部署不耗时
后台更新 更新也就不需要重新部署 双重节省构建时间额度


部署和更新一旦快了 人就不容易烦躁 额度就绝对够用 也不至于担心发不出文章
即使hugo的极速构建 也是达不到这种速度的，它的构建速度在这模式面前显得很疲软无力

```

## 差距之处

```bash
有几个坑，好像全占了

主题层可以别整，别搞的王嘉祥还要适配你，
只把内容读写弄丝滑了就行，只要后台发布和修改在cnb能立马生效就够了
解析和渲染全交给框架和主题

中间别绕blob，有blob就必定快不起来
这就是最大坑之一


坑二就是blob
cnb都已经能完美解决存储了，还整blob多此一举，而且也没比cnb快
存文档，没什么能比得上git这种，所以千万别绕到其它地方，除非用数据库


先克隆王嘉祥，在改内容管线，主题层绝不自己做，因为你做不好
只弄存储层和内容接线，解析和渲染主题都自带，只要让主题接上你想要的内容源
astro默认是本地管线，外部源，astro只给接口，没直接实现，这部分要动不少东西



这部分，虽然astro没直接做，但是cf做了
动态源怎么实现参考cf的这个主题EmDash
cf有个现成的cms主题，算是现成的参考
EmDash是对标WP的，具备很高参考价值

这个足够能帮你实现，只是它还不够极致，但能实现入门
cf走的是大众路线
这个可以让你不偏离基本规则和逻辑
至少ai可以有参考
我那个，实际上ai看不到多少东西，因为后端本来就看不到，一定会偏
```

## 无限层级目录

```bash
astro默认就可以无限套 基本不用太操心
不是给你演示过万层目录 无限层目录吗
只要是个框架 都支持多层目录，只要是个框架都支持多层目录
市面上 还没听说过哪个框架不支持多层目录的
```

## 缺博客后台

```bash
@w3c发言：

我是复制的nuxt ui，也就是几段css，不是nuxt框架
你要是整上nuxt框架 那就重了
我只是从nuxt ui里挑选了一些元素css

tailwindcss
这里全都有
https://tailwindcss.com/
https://headlessui.com/

把这个名字报给ai就够了
https://tailwind-admin.com
专门做后台的
随便找一个发给ai

```
