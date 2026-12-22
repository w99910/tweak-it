// Blog posts for tweakit.today/blog.
//
// Each post becomes its own pre-rendered page at /blog/<slug> and an entry in
// sitemap.xml (see vite.config.ts). This file must not import assets, because
// vite.config.ts imports it to build the sitemap. Images are referenced by file
// name in src/assets/show-cases and resolved in BlogPost.vue.
//
// Body is trusted HTML written here (rendered with v-html). Keep feature claims
// in line with the extension: preset styles are free; custom styles, per-site
// styles, sync and auto-apply are for subscribers.

export interface BlogPost {
    slug: string;
    title: string;
    /** Shorter heading shown on the page and in the blog index. */
    heading: string;
    description: string;
    /** ISO date, YYYY-MM-DD. */
    published: string;
    updated?: string;
    image?: string;
    imageAlt?: string;
    body: string;
}

const cta = `<p>TweakIt is free to install on Chrome, Firefox, Edge, Brave, Arc and other Chromium or Firefox-based browsers. All preset styles are free. Custom styles, per-site styles, auto-apply and sync come with the paid plan (see <a href="/#pricing">pricing</a>).</p>`;

export const posts: BlogPost[] = [
    {
        slug: 'change-website-background',
        title: 'How to Change the Background of Any Website (Colour, Picture or Gradient)',
        heading: 'How to change the background of any website',
        description:
            'Swap a website’s white background for a colour, photo or gradient. Three ways to do it in your browser, from a one-click theme to your own CSS.',
        published: '2026-12-22',
        image: 'show-case-8.webp',
        imageAlt: 'A GitHub dashboard with a dark blue background added by TweakIt',
        body: `
<p>Most websites give you a white background, a dark one if you are lucky, and nothing else. You can still change it. The change happens only in your browser, so the site itself is untouched and nobody else sees it.</p>

<h2>The quick way: pick a ready-made background</h2>
<p><strong>TweakIt</strong> is a browser extension that restyles websites. Its free preset themes include several that replace the background:</p>
<ul>
  <li><strong>Gradient</strong>, <strong>Dark Blue</strong>, <strong>Even Night</strong> and <strong>Soft Pink</strong> for colour gradients;</li>
  <li><strong>Sky Background</strong> and <strong>Forest Background</strong> for photos;</li>
  <li><strong>Grainy Blue</strong>, <strong>Grainy White</strong> and <strong>Grainy Dark</strong> for a soft paper texture;</li>
  <li><strong>Transparent</strong>, which removes the background for see-through browsers such as Zen.</li>
</ul>
<ol>
  <li>Install TweakIt from the Chrome Web Store or Firefox Add-ons.</li>
  <li>Open the website and click the TweakIt icon in your toolbar.</li>
  <li>Pick a theme under <strong>Preset Styles</strong> and press <strong>Apply Style</strong>. <strong>Reset</strong> puts the page back.</li>
</ol>
<p>The <a href="/themes">themes page</a> shows what each one looks like.</p>

<h2>Use your own picture, colour or gradient</h2>
<p>With the lifetime plan you can make a custom style. In the <strong>Custom Style</strong> tab:</p>
<ul>
  <li><strong>Background Color</strong> sets a single colour, such as a warm off-white that is easier on the eyes than pure white.</li>
  <li><strong>Background Image</strong> takes the address of a picture (right-click a picture and choose <em>Copy image address</em>) or any CSS gradient, for example <code>linear-gradient(160deg, #0093e9, #80d0c7)</code>.</li>
</ul>
<p>Set <strong>Color</strong>, the text colour, to match, save it with <strong>Create Style</strong>, and use <strong>Apply to</strong> to keep it on one website or use it everywhere. The <a href="https://doc.tweakit.today/CustomStyle/Background_Image" target="_blank" rel="noopener">background image guide</a> has more examples.</p>

<h2>The do-it-yourself way: your own CSS</h2>
<p>If you know CSS, a userstyle manager such as Stylus can add rules to a site, for example:</p>
<pre><code>html, body {
  background: #1b1b2f !important;
}</code></pre>
<p>This gives you full control, but most sites also paint their panels, cards and headers in solid colours, so you usually need more rules for each site and have to update them when the site changes. TweakIt does that part for you: it makes the panels follow the new background, adjusts the text so it stays readable and gives menus a frosted surface.</p>

<h2>Where it can't change the background</h2>
<p>No extension can restyle the browser's own pages, such as settings or a new tab, or the extension stores.</p>

<h2>Get started</h2>
${cta}
`,
    },
    {
        slug: 'transparent-browser-glass-ui',
        title: 'Transparent Browser Guide: Glass UI in Zen, Firefox and Chrome',
        heading: 'How to make your browser transparent (glass UI)',
        description:
            'Want a see-through, glass-style browser? Here is what really works in Zen, Firefox and Chrome, and how TweakIt makes the websites themselves transparent.',
        published: '2026-12-09',
        updated: '2026-12-22',
        image: 'show-case-7.webp',
        imageAlt: 'Twitch in Chrome with a transparent page and a blue and pink gradient showing through behind the streams',
        body: `
<p>Transparent, frosted "glass" browsers are everywhere on setup screenshots: the desktop wallpaper glows through the tabs, the sidebar and even the web page. Getting that look yourself is confusing, because it is really two separate effects, and every browser handles them differently.</p>
<ul>
  <li><strong>A transparent browser window.</strong> The browser's own frame, toolbar and tab area let your desktop show through. Only the browser itself can do this.</li>
  <li><strong>Transparent websites.</strong> The page you are reading drops its solid white or black background, so whatever is behind it shows through. This is what <strong>TweakIt</strong> does, on any site, in any browser.</li>
</ul>
<p>You need the second part in every browser. Even in a browser with a see-through window, almost every website paints its own solid background on top, so the page stays a flat white or black rectangle. This guide covers both parts, browser by browser, and is honest about where each one works.</p>

<h2>The quick answer</h2>
<ul>
  <li><strong>Zen:</strong> yes, the full effect. Zen can make its window translucent, and with TweakIt the websites become see-through too, so your wallpaper shows behind the page.</li>
  <li><strong>Firefox:</strong> possible with some setup. Firefox has no switch for it, but a <code>userChrome.css</code> tweak plus TweakIt gets you there.</li>
  <li><strong>Chrome, Edge, Brave, Opera and other Chromium browsers:</strong> no real window transparency. You can still get a convincing glass look on websites with TweakIt, by putting a gradient or your own wallpaper behind a see-through page.</li>
</ul>

<h2>What TweakIt adds: see-through websites with frosted menus</h2>
<p>TweakIt is a browser extension that restyles websites. Its glass features work the same way in every browser:</p>
<ul>
  <li><strong>The Transparent preset</strong> removes the solid backgrounds from the page and its panels and switches the text to white, so whatever sits behind the page shows through.</li>
  <li><strong>Picture and gradient presets</strong> such as <strong>Gradient</strong>, <strong>Even Night</strong>, <strong>Dark Blue</strong>, <strong>Grainy Blue</strong>, <strong>Sky Background</strong> and <strong>Forest Background</strong> make the page see-through and put a background behind it in one step.</li>
  <li><strong>Frosted-glass menus.</strong> On a see-through style, menus, dropdowns, dialogs and tooltips get a tinted, blurred surface of their own, so they look like frosted glass instead of printing their text over the page behind them.</li>
  <li><strong>Readable text.</strong> TweakIt checks text against what is behind it and fixes text that would be hard to read, and keeps colourful buttons and badges in their own colour.</li>
  <li><strong>Your own wallpaper</strong> (paid plan). Set any image or CSS gradient as the background in a custom style.</li>
</ul>
<p>All presets, including Transparent and the gradient themes, are free.</p>

<h2>Zen: a fully transparent browser</h2>
<p><a href="https://zen-browser.app/" target="_blank" rel="noopener">Zen</a> is a Firefox-based browser with transparency built in. Setting names can change between releases, so check them against <a href="https://docs.zen-browser.app/guides/about-config-flags" target="_blank" rel="noopener">Zen's about:config guide</a> if something doesn't match.</p>
<ol>
  <li>Type <code>about:config</code> in the address bar and accept the warning.</li>
  <li>Set <code>browser.tabs.allow_transparent_browser</code> to <strong>true</strong>. Zen's guide describes it as changing the default website background to your theme colour, so a page without its own background shows the browser behind it.</li>
  <li>Turn on the window effect for your system:
    <ul>
      <li><strong>Windows 11:</strong> Zen uses Windows' acrylic blur by default (<code>zen.theme.acrylic-elements</code>). Community guides also set <code>widget.transparent-windows</code> and <code>widget.windows.mica</code> to true.</li>
      <li><strong>Linux:</strong> set <code>zen.widget.linux.transparency</code> to true. On KDE Plasma, blur needs a compositor effect such as kwin-effects-forceblur.</li>
      <li><strong>macOS:</strong> Zen's macOS window settings have changed between releases; search <code>about:config</code> for <code>macos</code> to see the translucency options in your version.</li>
    </ul>
  </li>
  <li>Restart Zen. Then right-click the toolbar, choose <strong>Change Theme Colors</strong> and pick a colour with some transparency, so the window tint is light enough to see through.</li>
  <li>Install TweakIt from Firefox Add-ons (Zen installs Firefox extensions).</li>
  <li>Open any website, click the TweakIt icon, choose <strong>Transparent</strong> in <strong>Preset Styles</strong> and press <strong>Apply Style</strong>.</li>
</ol>
<p>Now the website itself is clear, so the translucent Zen window, and the wallpaper behind it, shows through the page. Because Transparent uses white text, it reads best over a dark or mid-tone wallpaper or theme colour.</p>
<p>Zen's guide warns that the transparency setting can make some websites look wrong on their own. That is the part TweakIt takes care of: it clears backgrounds in a consistent way and gives menus and popups a frosted surface. If you use another tool that recolours sites, such as Dark Reader, turn it off on the sites you make transparent so the two don't fight.</p>

<h2>Firefox: transparent with a userChrome.css tweak</h2>
<p>Regular Firefox has no menu option for a transparent window, but its window can be made see-through with a custom stylesheet:</p>
<ol>
  <li>In <code>about:config</code>, set <code>toolkit.legacyUserProfileCustomizations.stylesheets</code> and <code>browser.tabs.allow_transparent_browser</code> to <strong>true</strong>.</li>
  <li>Add a <code>userChrome.css</code> file to your profile's <code>chrome</code> folder that removes the window and toolbar backgrounds. Several community projects on GitHub share ready-made ones; pick one tested on your operating system and Firefox version, because the results vary between Windows, macOS and Linux.</li>
  <li>Install TweakIt from Firefox Add-ons and apply the <strong>Transparent</strong> preset on the sites you want see-through.</li>
</ol>
<p>If you don't want to edit Firefox's files, skip the window part and use a TweakIt gradient or picture preset instead, as in the Chrome section below. It looks almost the same in a normal-sized window.</p>

<h2>Chrome, Edge and Brave: the glass look without a transparent window</h2>
<p>Chrome does not let the browser window become see-through. Chrome themes can change the colours and images of the frame and new tab page, but they can't make it transparent, and no extension can either. Chrome's experimental Windows 11 Mica title bar only ever lived behind a flag, and recent reports say Google is <a href="https://piunikaweb.com/2026/08/07/chrome-removing-windows-11-mica-titlebar" target="_blank" rel="noopener">removing that experiment</a>. Edge, Brave and Opera are built on the same engine, and none of them lets a web page show the desktop behind it.</p>
<p>What you can do in Chrome is make the websites transparent and choose what shows through. With TweakIt:</p>
<ol>
  <li>Install TweakIt from the Chrome Web Store.</li>
  <li>Open a site and click the TweakIt icon.</li>
  <li>Pick a see-through preset with a background: <strong>Gradient</strong>, <strong>Even Night</strong> or <strong>Dark Blue</strong> for a glowing colour wash, <strong>Grainy Blue</strong> or <strong>Grainy Dark</strong> for a textured look, or <strong>Sky Background</strong> and <strong>Forest Background</strong> for a photo.</li>
  <li>Press <strong>Apply Style</strong>. Menus and dialogs on the page now open as frosted glass panels over that background.</li>
</ol>
<p><strong>Match your desktop.</strong> For the closest thing to a transparent browser in Chrome, subscribers can use their own desktop wallpaper as the background: open <strong>Custom Style</strong>, set <strong>Background Image</strong> under <strong>General</strong> to the wallpaper's image address, and save it with <strong>Create Style</strong>. With a maximised window, the page looks like it sits on your desktop. The <a href="https://doc.tweakit.today/CustomStyle/Background_Image" target="_blank" rel="noopener">background image guide</a> has the details.</p>
<p>The Transparent preset on its own is less useful in Chrome, because there is nothing see-through behind the page: you get a plain dark page. Pair it with a background as above.</p>

<h2>Keep the glass look on the sites you choose</h2>
<p>A transparent style suits YouTube, Twitch, Reddit and other media-heavy sites, while you may want spreadsheets or work tools left alone. Subscribers can use <strong>Apply to</strong> to keep a style on one site, turn on <strong>Re-apply my styles when pages load</strong> so it is back each time, and <strong>sync</strong> styles between browsers, so the same glass theme follows you from Zen at home to Chrome at work.</p>
<p>If a single panel on a site ends up see-through when you'd rather it stayed solid, <a href="https://doc.tweakit.today/CustomStyle/exclude_elements" target="_blank" rel="noopener">Exclude Elements</a> keeps that part of the page as it was. For YouTube specifically, see <a href="/transparent-youtube">how to make YouTube transparent</a>.</p>

<h2>Get started</h2>
${cta}
`,
    },
    {
        slug: 'change-youtube-background',
        title: 'How to Change the YouTube Background: Transparent, Gradient or Your Own Image',
        heading: 'How to change the YouTube background',
        description:
            'YouTube only offers light and dark themes. Here is how to give YouTube a transparent, gradient or custom image background with a free browser extension.',
        published: '2026-12-08',
        updated: '2026-12-22',
        image: 'show-case-1.webp',
        imageAlt: 'YouTube music page with a pink and blue gradient background showing through a transparent page',
        body: `
<p>YouTube gives you two choices for how it looks: a light theme and a dark theme. If you want something else, such as a see-through page, a colourful gradient or a photo of your own behind the videos, YouTube's settings can't do it. A browser extension can.</p>
<p>This guide shows how to change the YouTube background with <strong>TweakIt</strong>, a browser extension that restyles websites. It takes about a minute and the basic themes are free.</p>

<h2>Option 1: make YouTube transparent</h2>
<p>The most popular look is a transparent YouTube, where the solid white or black background disappears and the page sits on top of a softer background. We have a full guide for this on the <a href="/transparent-youtube">transparent YouTube page</a>, and a guide to <a href="/blog/transparent-browser-glass-ui">making your whole browser transparent</a> in Zen, Firefox and Chrome. The short version is:</p>
<ol>
  <li>Install TweakIt from the Chrome Web Store or Firefox Add-ons.</li>
  <li>Open <strong>youtube.com</strong> and click the TweakIt icon in your browser toolbar.</li>
  <li>In the <strong>Preset Styles</strong> tab, pick <strong>Transparent</strong>.</li>
  <li>Press <strong>Apply Style</strong>.</li>
</ol>

<h2>Option 2: use a gradient or picture preset</h2>
<p>Several of TweakIt's free presets combine a transparent page with a background behind it, which suits YouTube well because thumbnails and videos keep their colours while the empty space around them changes. Try these:</p>
<ul>
  <li><strong>Gradient</strong>, <strong>Even Night</strong> and <strong>Soft Pink</strong> for smooth colour gradients.</li>
  <li><strong>Grainy Blue</strong>, <strong>Grainy White</strong> and <strong>Grainy Dark</strong> for a textured, film-grain look.</li>
  <li><strong>Dark Blue</strong> for a deep blue radial glow.</li>
  <li><strong>Sky Background</strong> and <strong>Forest Background</strong> for a photo of sky or misty mountains behind the page.</li>
</ul>
<p>Click a preset to select it, then press <strong>Apply Style</strong>. If you don't like it, pick another one, or press <strong>Reset</strong> to go back to YouTube's normal look.</p>

<h2>Option 3: put your own image behind YouTube</h2>
<p>If you have a wallpaper you love, you can use it as the YouTube background. This uses TweakIt's custom styles, which are part of the paid plan:</p>
<ol>
  <li>Open the <strong>Custom Style</strong> tab.</li>
  <li>Under <strong>General</strong>, set <strong>Background Image</strong> to the address of an image, or to any CSS gradient such as <code>linear-gradient(160deg, #0093E9, #80D0C7)</code>.</li>
  <li>Adjust the text colour if you need more contrast.</li>
  <li>Click <strong>Create Style</strong> and give it a name. It now appears with the presets, ready to apply.</li>
</ol>
<p>The <a href="https://doc.tweakit.today/CustomStyle/Background_Image" target="_blank" rel="noopener">background image guide</a> in the documentation covers the details.</p>

<h2>Keep YouTube styled but leave other sites alone</h2>
<p>Subscribers choose where a style goes with <strong>Apply to</strong>: only this site, the whole domain or every website. YouTube gets its gradient while Gmail or your work tools stay as they are. They can also turn on <strong>Re-apply my styles when pages load</strong> in Settings, so the style is put back every time a page loads without opening the extension.</p>

<h2>What if a menu looks wrong?</h2>
<p>YouTube has many pop-up menus, and occasionally one of them ends up see-through when you'd rather it stayed solid. In a custom style you can use <strong>Exclude Elements</strong> to keep a specific part of the page untouched. The documentation's <a href="https://doc.tweakit.today/CustomStyle/exclude_elements" target="_blank" rel="noopener">exclude elements guide</a> walks through doing this for the YouTube profile menu.</p>

<h2>Get started</h2>
${cta}
`,
    },
    {
        slug: 'dark-mode-for-any-website',
        title: 'How to Get Dark Mode on Any Website (Even Sites Without One)',
        heading: 'How to get dark mode on any website',
        description:
            'Plenty of websites still have no dark mode. Here is how to switch any site to a dark theme in your browser, with free presets and optional custom colours.',
        published: '2026-12-08',
        updated: '2026-12-22',
        image: 'show-case-3.webp',
        imageAlt: 'A Discord server channel shown in a dark theme',
        body: `
<p>Dark mode is easier on the eyes at night, and many people simply prefer it. But plenty of websites still only come in bright white, and even sites that have a dark theme hide it in different places. The easy fix is to switch sites to dark mode from your browser instead of waiting for each website to add it.</p>
<p>Here's how to do it with <strong>TweakIt</strong>, a browser extension that restyles any website.</p>

<h2>Turn on dark mode in two clicks</h2>
<ol>
  <li>Install TweakIt from the Chrome Web Store or Firefox Add-ons.</li>
  <li>Open the website you want to darken and click the TweakIt icon in your toolbar.</li>
  <li>In <strong>Preset Styles</strong>, choose one of the dark presets below.</li>
  <li>Press <strong>Apply Style</strong>.</li>
</ol>
<p>To undo it, open TweakIt and press <strong>Reset</strong>.</p>

<h2>Which dark preset to pick</h2>
<p>All of these are free:</p>
<ul>
  <li><strong>Dark</strong>: a pure black background. Good on OLED screens and for the strongest contrast.</li>
  <li><strong>Night</strong>: a very dark navy, a little softer than pure black.</li>
  <li><strong>Dusk</strong>: a charcoal grey, for people who find black too harsh.</li>
  <li><strong>Tight Reader</strong>: a near-black background with light text in the Inter font and a narrower page, which works well for long articles.</li>
  <li><strong>Grainy Dark</strong>, <strong>Dark Blue</strong> and <strong>Even Night</strong>: darker backgrounds with texture or colour, if plain dark feels dull.</li>
</ul>
<p>TweakIt adjusts text colours so they stay readable on the new background, which is the part that usually breaks when you darken a page by hand.</p>

<h2>Make your own dark theme</h2>
<p>If none of the presets is quite right, subscribers can build a custom style. In the <strong>Custom Style</strong> tab you can set your own <strong>Background Color</strong> and <strong>Color</strong> for the text, and give headings and paragraphs their own colours. Save it with <strong>Create Style</strong> and it appears next to the presets.</p>

<h2>Keep dark mode on as you browse</h2>
<p>On the free plan you apply a style when you want it. With the paid plan you can:</p>
<ul>
  <li>turn on <strong>Re-apply my styles when pages load</strong> in Settings, so your dark theme is back whenever a page loads;</li>
  <li>use <strong>Apply to</strong> to pick this site, the whole domain or every website, so only the sites you choose go dark;</li>
  <li>turn on <strong>sync</strong>, so your styles follow you to your other browsers.</li>
</ul>

<h2>Does it work on every site?</h2>
<p>It works on most websites, including news sites, documentation, forums and web apps. Very complex pages sometimes have a pop-up or panel that doesn't look right with a new background. Subscribers can fix that with <strong>Exclude Elements</strong>, which leaves chosen parts of the page untouched. If a site gives you trouble, email <a href="mailto:support@tweakit.today">support@tweakit.today</a>.</p>

<h2>Get started</h2>
${cta}
`,
    },
    {
        slug: 'custom-reddit-theme',
        title: 'How to Get a Custom Reddit Theme in Your Browser',
        heading: 'How to get a custom Reddit theme',
        description:
            'Reddit only lets you choose light or dark mode. Here is how to give Reddit a custom theme with new backgrounds, colours and fonts using a browser extension.',
        published: '2026-12-08',
        updated: '2026-12-22',
        image: 'show-case-2.webp',
        imageAlt: 'Reddit home feed restyled with a bright blue background',
        body: `
<p>Reddit's own appearance settings stop at light mode and dark mode. Community themes only change a subreddit's banner and colours for everyone, not how Reddit looks for you. If you want your own Reddit theme, with a different background, colour or font across the whole site, you can do it in your browser.</p>
<p>This guide uses <strong>TweakIt</strong>, a browser extension that restyles websites. The same steps work on X, GitHub, Twitch, Discord in the browser and most other sites.</p>

<h2>Apply a ready-made Reddit theme</h2>
<ol>
  <li>Install TweakIt from the Chrome Web Store or Firefox Add-ons.</li>
  <li>Open <strong>reddit.com</strong> and click the TweakIt icon in your toolbar.</li>
  <li>Browse the <strong>Preset Styles</strong>. You can search them by name.</li>
  <li>Click one, then press <strong>Apply Style</strong>.</li>
</ol>
<p>Presets that look good on Reddit:</p>
<ul>
  <li><strong>Grainy Blue</strong> for a bold, textured blue background.</li>
  <li><strong>Night</strong> or <strong>Dusk</strong> for a darker Reddit that's softer than the built-in dark mode.</li>
  <li><strong>Sepia</strong> or <strong>Milky</strong> for a warm or soft light theme that's gentler than plain white.</li>
  <li><strong>Sky Background</strong> or <strong>Forest Background</strong> to scroll your feed over a photo.</li>
</ul>
<p>Presets are free. Press <strong>Reset</strong> at any time to get the normal Reddit back.</p>

<h2>Build your own Reddit theme</h2>
<p>Subscribers can go further in the <strong>Custom Style</strong> tab. A style has three groups of settings: <strong>General</strong> for the whole page, plus <strong>Header</strong> and <strong>Paragraph</strong> to treat titles and body text differently. You can change:</p>
<ul>
  <li>background colour, or a background image or gradient;</li>
  <li>text colour, font (any Google Font), font size, letter spacing, word spacing and line height;</li>
  <li>page width;</li>
  <li>the mouse cursor.</li>
</ul>
<p>When it looks right, click <strong>Create Style</strong>, name it something like "My Reddit", and it joins your presets.</p>

<h2>Use the theme only on Reddit</h2>
<p>To keep your theme on Reddit alone, subscribers set <strong>Apply to</strong> to Reddit only before pressing <strong>Apply Style</strong>. Turn on <strong>Re-apply my styles when pages load</strong> in Settings and your Reddit theme is there every time you open the site, and with <strong>sync</strong> it carries over to your other browsers.</p>

<h2>Get started</h2>
${cta}
`,
    },
    {
        slug: 'change-font-on-any-website',
        title: 'How to Change the Font on Any Website',
        heading: 'How to change the font on any website',
        description:
            'Don’t like the font a website uses? Here is how to change the font, size and spacing of any site in Chrome or Firefox, with free presets or any Google Font.',
        published: '2026-12-08',
        updated: '2026-12-22',
        body: `
<p>Some websites use fonts that are too thin, too small or just hard to read. Browsers let you set a default font, but most sites override it with their own. To really change the font on a website, you need an extension that restyles the page.</p>
<p>Here is how to do it with <strong>TweakIt</strong>.</p>

<h2>Quick option: a preset with a different font</h2>
<p>Several free presets change the font along with the colours:</p>
<ul>
  <li><strong>Minimalist</strong>: the Merriweather serif font on an off-white background, for a book-like feel.</li>
  <li><strong>Tight Reader</strong>: the clean Inter font, light text on a dark background and a narrower page.</li>
  <li><strong>Sepia</strong>: Poppins and Inter on a warm sepia background.</li>
  <li><strong>Hand Writing</strong>: playful handwritten fonts, for fun more than for reading.</li>
</ul>
<p>Open any site, click the TweakIt icon in your toolbar, choose a preset under <strong>Preset Styles</strong> and press <strong>Apply Style</strong>. Press <strong>Reset</strong> to undo.</p>

<h2>Use any Google Font</h2>
<p>With the paid plan you can pick the exact font you want from the <a href="https://fonts.google.com/" target="_blank" rel="noopener">Google Fonts</a> library:</p>
<ol>
  <li>Find a font you like on Google Fonts and note its name, for example <em>Atkinson Hyperlegible</em> or <em>Lora</em>.</li>
  <li>Open TweakIt's <strong>Custom Style</strong> tab.</li>
  <li>Type the font name into <strong>Font Family</strong>. You can set it under <strong>General</strong> for the whole page, or separately under <strong>Header</strong> and <strong>Paragraph</strong> to use one font for titles and another for body text.</li>
  <li>The page updates as you type, so you can try a few fonts before you decide.</li>
  <li>Click <strong>Create Style</strong> to save it.</li>
</ol>
<p>Leave Font Family empty to keep the site's own font.</p>

<h2>Change size and spacing too</h2>
<p>The font is often only half the problem. In a custom style you can also set:</p>
<ul>
  <li><strong>Font Size</strong>, in px or em;</li>
  <li><strong>Line Height</strong>, to give lines more room;</li>
  <li><strong>Letter Spacing</strong> and <strong>Word Spacing</strong>, which many people with dyslexia find helpful;</li>
  <li><strong>Color</strong> (the text colour), if the site's grey text is too faint.</li>
</ul>
<p>Each setting has its own page in the <a href="https://doc.tweakit.today/CustomStyle/Font_Family" target="_blank" rel="noopener">documentation</a>.</p>

<h2>One font everywhere, or just on one site</h2>
<p>On the free plan a style applies to every website, which is handy if you want the same comfortable font everywhere. Subscribers can use <strong>Apply to</strong> to keep a font on one site, and turn on <strong>Re-apply my styles when pages load</strong> so it is used every time the page loads.</p>

<h2>Get started</h2>
${cta}
`,
    },
    {
        slug: 'make-websites-easier-to-read',
        title: 'Make Any Website Easier to Read: Width, Spacing and Reading Themes',
        heading: 'Make any website easier to read',
        description:
            'Long lines, tiny text and glaring white pages make articles tiring to read. Here is how to fix width, spacing and colours on any website in your browser.',
        published: '2026-12-08',
        updated: '2026-12-22',
        image: 'show-case-6.webp',
        imageAlt: 'A Medium article restyled with a dark reading theme',
        body: `
<p>Many websites are tiring to read. Text stretches across a wide monitor, lines are packed tightly together, and a bright white background glares at night. Browser reader modes help on simple articles, but they strip the page down and don't work on forums, docs or web apps.</p>
<p>Another approach is to restyle the page itself, keeping the site working while changing how its text looks. This is what <strong>TweakIt</strong> does.</p>

<h2>Start with a reading preset</h2>
<p>These free presets are designed for reading:</p>
<ul>
  <li><strong>Tight Reader</strong>: narrows the column of text to about half the screen, uses the Inter font and puts light text on a near-black background. Menus and sidebars keep their size. Shorter lines are easier for your eyes to follow.</li>
  <li><strong>Sepia</strong>: a warm, paper-like background with brown text, softer than white.</li>
  <li><strong>Minimalist</strong>: an off-white background with the Merriweather serif font.</li>
  <li><strong>Milky</strong>: a soft light grey background, for when white is too bright but dark feels wrong.</li>
</ul>
<p>Open the page, click the TweakIt icon, choose a preset in <strong>Preset Styles</strong> and press <strong>Apply Style</strong>. <strong>Reset</strong> puts the page back.</p>

<h2>Fine-tune it with a custom style</h2>
<p>Subscribers can build a reading style that fits them exactly. In the <strong>Custom Style</strong> tab:</p>
<ul>
  <li><strong>Width</strong> sets how wide the column of text is, as a percentage of the screen. Somewhere between 40% and 60% keeps lines comfortable on a large monitor.</li>
  <li><strong>Font Size</strong> makes small text bigger without zooming the whole page.</li>
  <li><strong>Line Height</strong> adds space between lines, which helps you keep your place.</li>
  <li><strong>Letter Spacing</strong> and <strong>Word Spacing</strong> separate characters and words, which many readers with dyslexia find helpful.</li>
  <li><strong>Background Color</strong> and <strong>Color</strong> (for text) set the contrast you are comfortable with.</li>
</ul>
<p>Headers and paragraphs have their own settings, so you can keep headings compact while giving body text more room. Save the result with <strong>Create Style</strong>.</p>

<h2>Read comfortably everywhere</h2>
<p>Once you have a style you like, subscribers can turn on <strong>Re-apply my styles when pages load</strong>, use <strong>Apply to</strong> for sites that need special treatment, and <strong>sync</strong> styles across browsers.</p>

<h2>Get started</h2>
${cta}
`,
    },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
