"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.activate = activate;
exports.deactivate = deactivate;
// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
const vscode = __importStar(require("vscode"));
// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed
function activate(context) {
    // Function to create and show the webview panel
    const showCSharpFeaturesPanel = () => {
        const panel = vscode.window.createWebviewPanel('newCSharp12Features', 'What\'s new in C# 12', vscode.ViewColumn.One, { enableScripts: true });
        panel.webview.html = getWebviewContent();
    };
    // Register the command
    const disposable = vscode.commands.registerCommand('new-c--features.newCSharpFeatures', showCSharpFeaturesPanel);
    context.subscriptions.push(disposable);
    // Show the panel immediately when the extension activates
    showCSharpFeaturesPanel();
}
function getWebviewContent() {
    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>What's new in C# 12</title>
    <!-- Add highlight.js CSS -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.7.0/styles/vs2015.min.css">
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
            padding: 0 20px;
            line-height: 1.5;
            color: var(--vscode-foreground);
        }
        h1, h2 {
            border-bottom: 1px solid var(--vscode-panel-border);
            padding-bottom: 5px;
        }
        pre {
            background-color: var(--vscode-editor-background);
            border-radius: 0 0 3px 3px;
            padding: 10px;
            overflow: auto;
            margin: 0;
            border: 1px solid var(--vscode-panel-border);
        }
        code {
            font-family: Menlo, Monaco, Consolas, 'Courier New', monospace;
            font-size: 14px;
            color: var(--vscode-editor-foreground);
        }
        .code-container {
            position: relative;
            margin: 0 0 16px 0;
        }
        .code-title {
            box-sizing: content-box;
            background-color: var(--vscode-textBlockQuote-background, var(--vscode-editor-background));
            color: var(--vscode-foreground);
            border: 1px solid var(--vscode-panel-border);
            min-height: 30px;
            border-bottom: 0;
            flex-direction: row;
            margin-top: 16px;
            font-size: .8rem;
            display: flex;
            align-items: center;
            padding: 0 12px;
            border-radius: 3px 3px 0 0;
        }
        .hljs {
            display: block;
            overflow-x: auto;
            padding: 0.5em;
            color: var(--vscode-editor-foreground, #d4d4d4);
            background: var(--vscode-editor-background, #1e1e1e);
        }
        
        .hljs-keyword {
            color: var(--vscode-symbolIcon-keywordForeground, #569cd6);
            font-weight: bold;
        }
        
        .hljs-string {
            color: var(--vscode-symbolIcon-stringForeground, #ce9178);
        }
        
        .hljs-comment {
            color: var(--vscode-symbolIcon-commentForeground, #6a9955);
            font-style: italic;
        }
        
        .hljs-number {
            color: var(--vscode-symbolIcon-numberForeground, #b5cea8);
        }
        
        .hljs-built_in {
            color: var(--vscode-symbolIcon-typeParameterForeground, #4ec9b0);
        }
        
        .hljs-meta {
            color: var(--vscode-symbolIcon-operatorForeground, #d4d4d4);
        }
        
        /* Additional syntax highlighting elements */
        .hljs-type,
        .hljs-class,
        .hljs-struct {
            color: var(--vscode-symbolIcon-classForeground, #4ec9b0);
        }
        
        .hljs-function {
            color: var(--vscode-symbolIcon-methodForeground, #dcdcaa);
        }
        
        .hljs-variable {
            color: var(--vscode-symbolIcon-variableForeground, #9cdcfe);
        }
        
        .hljs-params {
            color: var(--vscode-symbolIcon-parameterForeground, #9cdcfe);
        }
        
        .hljs-operator {
            color: var(--vscode-symbolIcon-operatorForeground, #d4d4d4);
        }
        
        .hljs-attribute {
            color: var(--vscode-symbolIcon-propertyForeground, #9cdcfe);
        }
        
        .hljs-tag,
        .hljs-name {
            color: var(--vscode-symbolIcon-interfaceForeground, #4ec9b0);
        }
        
        .hljs-literal {
            color: var(--vscode-symbolIcon-constantForeground, #569cd6);
        }
        
        /* C# specific syntax */
        .language-csharp .hljs-preprocessor {
            color: var(--vscode-symbolIcon-preprocessorForeground, #6a9955);
        }
        
        .language-csharp .hljs-namespace {
            color: var(--vscode-symbolIcon-namespaceForeground, #4ec9b0);
        }
        
        .language-csharp .hljs-title.function_ {
            color: var(--vscode-symbolIcon-methodForeground, #dcdcaa);
        }
        
        .language-csharp .hljs-title.class_ {
            color: var(--vscode-symbolIcon-classForeground, #4ec9b0);
        }
        
        .language-csharp .hljs-keyword.operator {
            color: var(--vscode-symbolIcon-operatorForeground, #d4d4d4);
        }
        
        /* Enhance code blocks appearance */
        pre {
            background-color: var(--vscode-editor-background, #1e1e1e);
            border-radius: 0 0 3px 3px;
            padding: 10px;
            overflow: auto;
            margin: 0;
            border: 1px solid var(--vscode-panel-border, #444);
        }
        
        code {
            font-family: 'Cascadia Code', Menlo, Monaco, Consolas, 'Courier New', monospace;
            font-size: 14px;
        }
        
        .code-container {
            position: relative;
            margin: 0 0 16px 0;
            border-radius: 3px;
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);
        }
        
        .code-title {
            box-sizing: content-box;
            background-color: var(--vscode-breadcrumb-background, #252526);
            color: var(--vscode-foreground, #cccccc);
            border: 1px solid var(--vscode-panel-border, #444);
            min-height: 30px;
            border-bottom: 0;
            flex-direction: row;
            margin-top: 16px;
            font-size: .8rem;
            display: flex;
            align-items: center;
            padding: 0 12px;
            border-radius: 3px 3px 0 0;
        }
        
        .hljs {
            color: var(--vscode-editor-foreground);
        }
        .hljs-keyword {
            color: var(--vscode-symbolIcon-keywordForeground, #569cd6);
        }
        .hljs-string {
            color: var(--vscode-symbolIcon-stringForeground, #ce9178);
        }
        .hljs-comment {
            color: var(--vscode-symbolIcon-commentForeground, #6a9955);
        }
        .hljs-number {
            color: var(--vscode-symbolIcon-numberForeground, #b5cea8);
        }
        .hljs-built_in {
            color: var(--vscode-symbolIcon-typeParameterForeground, #4ec9b0);
        }
        .hljs-meta {
            color: var(--vscode-symbolIcon-operatorForeground, #d4d4d4);
        }
        a {
            color: var(--vscode-textLink-foreground);
            text-decoration: none;
        }
        a:hover {
            text-decoration: underline;
        }
        .alert {
            padding: 15px;
            margin: 10px 0;
            border-left: 5px solid;
            background-color: var(--vscode-inputValidation-infoBackground);
        }
        .alert.is-info {
            border-color: var(--vscode-inputValidation-infoBorder);
        }
        .alert.is-warning {
            border-color: var(--vscode-inputValidation-warningBorder);
            background-color: var(--vscode-inputValidation-warningBackground);
        }
        .alert-title {
            font-weight: bold;
            margin-bottom: 5px;
        }
        .heading-wrapper {
            position: relative;
        }
        ol {
            padding-left: 20px;
        }
        ul {
            padding-left: 20px;
        }
    </style>
</head>
<body>
    <h1 id="whats-new-in-c-12">What's new in C# 12</h1>
    <div class="display-flex justify-content-space-between align-items-center flex-wrap-wrap page-metadata-container">
    </div>
    <nav id="center-doc-outline" class="doc-outline margin-bottom-sm" data-bi-name="intopic toc"
        aria-label="In this article">
        <h2 id="ms--in-this-article" class="title is-6 margin-block-xs">In this article</h2>
        <ol id="content-well-in-this-article-list" class="border-left padding-left-xxs">
            <li>
                <a href="#primary-constructors">Primary constructors</a>
            </li>
            <li>
                <a href="#collection-expressions">Collection expressions</a>
            </li>
            <li>
                <a href="#ref-readonly-parameters">ref readonly parameters</a>
            </li>
            <li>
                <a href="#default-lambda-parameters">Default lambda parameters</a>
            </li>
            <li>
                <a href="#alias-any-type">Alias any type</a>
            </li>
            <li>
                <a href="#inline-arrays">Inline arrays</a>
            </li>
            <li>
                <a href="#experimental-attribute">Experimental attribute</a>
            </li>
            <li>
                <a href="#interceptors">Interceptors</a>
            </li>
            <li>
                <a href="#see-also">See also</a>
            </li>
        </ol>
    </nav>
    <p>C# 12 includes the following new features. You can try these features using the latest <a
        href="https://visualstudio.microsoft.com/vs/preview/" data-linktype="external">Visual Studio 2022</a> version or
        the <a href="https://dotnet.microsoft.com/download/dotnet" data-linktype="external">.NET 8 SDK</a>.
    </p>
    <ul>
        <li>
            <p><a href="#primary-constructors" data-linktype="self-bookmark">Primary constructors</a> - Introduced in Visual
                Studio 2022 version 17.6 Preview 2.
            </p>
        </li>
        <li>
            <p><a href="#collection-expressions" data-linktype="self-bookmark">Collection expressions</a> - Introduced in
                Visual Studio 2022 version 17.7 Preview 5.
            </p>
        </li>
        <li>
            <p><a href="#inline-arrays" data-linktype="self-bookmark">Inline arrays</a> - Introduced in Visual Studio 2022
                version 17.7 Preview 3.
            </p>
        </li>
        <li>
            <p><a href="#default-lambda-parameters" data-linktype="self-bookmark">Optional parameters in lambda
                expressions</a> - Introduced in Visual Studio 2022 version 17.5 Preview 2.
            </p>
        </li>
        <li>
            <p><a href="#ref-readonly-parameters" data-linktype="self-bookmark"><code>ref readonly</code> parameters</a> - 
                Introduced in Visual Studio 2022 version 17.8 Preview 2.
            </p>
        </li>
        <li>
            <p><a href="#alias-any-type" data-linktype="self-bookmark">Alias any type</a> - Introduced in Visual Studio 2022
                version 17.6 Preview 3.
            </p>
        </li>
        <li>
            <p><a href="#experimental-attribute" data-linktype="self-bookmark">Experimental attribute</a> - Introduced in
                Visual Studio 2022 version 17.7 Preview 3.
            </p>
        </li>
        <li>
            <p><a href="#interceptors" data-linktype="self-bookmark">Interceptors</a> - <em>Preview feature</em> Introduced
                in Visual Studio 2022 version 17.7 Preview 3.
            </p>
        </li>
    </ul>
    <p>C# 12 is supported on <strong>.NET 8</strong>. For more information, see <a
        href="https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/configure-language-version" data-linktype="relative-path">C# language
        versioning</a>.
    </p>
    <p>You can download the latest .NET 8 SDK from the <a href="https://dotnet.microsoft.com/download"
        data-linktype="external">.NET downloads page</a>. You can also download <a
        href="https://visualstudio.microsoft.com/vs/" data-linktype="external">Visual Studio 2022</a>, which includes
        the .NET 8 SDK.
    </p>
    <div class="alert is-info">
        <p class="alert-title"><span aria-hidden="true">ℹ️</span> Note</p>
        <p>We're interested in your feedback on these features. If you find issues with any of these new features, create a
            <a href="https://github.com/dotnet/roslyn/issues/new/choose" data-linktype="external">new issue</a> in the <a
                href="https://github.com/dotnet/roslyn" data-linktype="external">dotnet/roslyn</a> repository.
        </p>
    </div>
    <div class="heading-wrapper" data-heading-level="h2">
        <h2 id="primary-constructors" class="heading-anchor">Primary constructors</h2>
    </div>
    <p>You can now create primary constructors in any <code>class</code> and <code>struct</code>. Primary constructors are
        no longer restricted to <code>record</code> types. Primary constructor parameters are in scope for the entire body
        of the class. To ensure that all primary constructor parameters are definitely assigned, all explicitly declared
        constructors must call the primary constructor using <code>this()</code> syntax. Adding a primary constructor to a
        <code>class</code> prevents the compiler from declaring an implicit parameterless constructor. In a
        <code>struct</code>, the implicit parameterless constructor initializes all fields, including primary constructor
        parameters to the 0-bit pattern.
    </p>
    <p>The compiler generates public properties for primary constructor parameters only in <code>record</code> types, either
        <code>record class</code> or <code>record struct</code> types. Nonrecord classes and structs might not always want
        this behavior for primary constructor parameters.
    </p>
    <p>You can learn more about primary constructors in the tutorial for <a href="https://learn.microsoft.com/en-us/dotnet/csharp/whats-new/tutorials/primary-constructors/tutorials/primary-constructors"
        data-linktype="relative-path">exploring primary constructors</a> and in the article on <a
        href="https://learn.microsoft.com/en-us/dotnet/csharp/programming-guide/classes-and-structs/instance-constructors#primary-constructors"
        data-linktype="relative-path">instance constructors</a>.</p>
    <div class="heading-wrapper" data-heading-level="h2">
        <h2 id="collection-expressions" class="heading-anchor">Collection expressions</h2>
    </div>
    <p>Collection expressions introduce a new terse syntax to create common collection values. Inlining other collections
        into these values is possible using a spread element <code>..e</code>.
    </p>
    <p>Several collection-like types can be created without requiring external BCL support. These types are:</p>
    <ul>
        <li>Array types, such as <code>int[]</code>.</li>
        <li>
            <a href="https://learn.microsoft.com/en-us/dotnet/api/system.span-1" class="no-loc" data-linktype="absolute-path">
                System.Span&lt;T&gt;
            </a>
            and 
            <a href="https://learn.microsoft.com/en-us/dotnet/api/system.readonlyspan-1" class="no-loc" data-linktype="absolute-path">
                System.ReadOnlySpan&lt;T&gt;
            </a>.
        </li>
        <li>
            Types that support collection initializers, such as 
            <a href="https://learn.microsoft.com/en-us/dotnet/api/system.collections.generic.list-1" class="no-loc" data-linktype="absolute-path">
                System.Collections.Generic.List&lt;T&gt;
            </a>.
        </li>
    </ul>
    <p>The following examples show uses of collection expressions:</p>
    <div class="code-container">
        <div class="code-title">C#</div>
        <pre><code class="hljs language-csharp">// Create an array:
int[] a = [1, 2, 3, 4, 5, 6, 7, 8];

// Create a list:
List&lt;string&gt; b = ["one", "two", "three"];

// Create a span
Span&lt;char&gt; c  = ['a', 'b', 'c', 'd', 'e', 'f', 'h', 'i'];

// Create a jagged 2D array:
int[][] twoD = [[1, 2, 3], [4, 5, 6], [7, 8, 9]];

// Create a jagged 2D array from variables:
int[] row0 = [1, 2, 3];
int[] row1 = [4, 5, 6];
int[] row2 = [7, 8, 9];
int[][] twoDFromVariables = [row0, row1, row2];</code></pre>
    </div>
    <p>The <em>spread element</em>, <code>..e</code> in a collection expression adds all the elements in that expression.
        The argument must be a collection type. The following examples show how the spread element works:
    </p>
    <div class="code-container">
        <div class="code-title">C#</div>
        <pre><code class="hljs language-csharp">int[] row0 = [1, 2, 3];
int[] row1 = [4, 5, 6];
int[] row2 = [7, 8, 9];
int[] single = [.. row0, .. row1, .. row2];
foreach (var element in single)
{
    Console.Write($"{element}, ");
}
// output:
// 1, 2, 3, 4, 5, 6, 7, 8, 9,</code></pre>
    </div>
    <p>The spread element evaluates each element of the enumerations expression. Each element is included in the output
        collection.
    </p>
    <p>You can use collection expressions anywhere you need a collection of elements. They can specify the initial value for
        a collection or be passed as arguments to methods that take collection types. You can learn more about collection
        expressions in the <a href="https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/collection-expressions"
            data-linktype="relative-path">language reference article on collection expressions</a> or the <a
            href="https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/proposals/csharp-12.0/collection-expressions" data-linktype="relative-path">feature
        specification</a>.
    </p>
    <div class="heading-wrapper" data-heading-level="h2">
        <h2 id="ref-readonly-parameters" class="heading-anchor"><code>ref readonly</code> parameters</h2>
    </div>
    <p>C# added <code>in</code> parameters as a way to pass readonly references. <code>in</code> parameters allow both
        variables and values, and can be used without any annotation on arguments.
    </p>
    <p>The addition of <code>ref readonly</code> parameters enables more clarity for APIs that might be using
        <code>ref</code> parameters or <code>in</code> parameters:
    </p>
    <ul>
        <li>APIs created before <code>in</code> was introduced might use <code>ref</code> even though the argument isn't
            modified. Those APIs can be updated with <code>ref readonly</code>. It won't be a breaking change for callers,
            as would be if the <code>ref</code> parameter was changed to <code>in</code>. An example is <a
                href="https://learn.microsoft.com/en-us/dotnet/api/system.runtime.interopservices.marshal.queryinterface" class="no-loc"
                data-linktype="absolute-path">System.Runtime.InteropServices.Marshal.QueryInterface</a>.
        </li>
        <li>
            APIs that take an <code>in</code> parameter, but logically require a variable. A value expression doesn't work.
            An example is 
            <a href="https://learn.microsoft.com/en-us/dotnet/api/system.readonlyspan-1.-ctor#system-readonlyspan-1-ctor(-0@)"
                class="no-loc" data-linktype="absolute-path">
                System.ReadOnlySpan&lt;T&gt;.ReadOnlySpan&lt;T&gt;(T)
            </a>.
        </li>
        <li>APIs that use <code>ref</code> because they require a variable, but don't mutate that variable. An example is <a
            href="https://learn.microsoft.com/en-us/dotnet/api/system.runtime.compilerservices.unsafe.isnullref" class="no-loc"
            data-linktype="absolute-path">System.Runtime.CompilerServices.Unsafe.IsNullRef</a>.</li>
    </ul>
    <p>To learn more about <code>ref readonly</code> parameters, see the article on <a
        href="https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/keywords/method-parameters#ref-readonly-modifier"
        data-linktype="relative-path">parameter modifiers</a> in the language reference, or the <a
        href="https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/proposals/csharp-12.0/ref-readonly-parameters" data-linktype="relative-path">ref
        readonly parameters</a> feature specification.
    </p>
    <div class="heading-wrapper" data-heading-level="h2">
        <h2 id="default-lambda-parameters" class="heading-anchor">Default lambda parameters</h2>
    </div>
    <p>You can now define default values for parameters on lambda expressions. The syntax and rules are the same as adding
        default values for arguments to any method or local function.
    </p>
    <div class="code-container">
        <div class="code-title">C#</div>
        <pre><code class="hljs language-csharp">// Lambda with default parameter
var increment = (int x, int step = 1) => x + step;

// Can be called with one or two arguments
Console.WriteLine(increment(10));     // Outputs: 11
Console.WriteLine(increment(10, 5));  // Outputs: 15</code></pre>
    </div>
    <p>You can learn more about default parameters on lambda expressions in the article on <a
        href="https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/lambda-expressions#input-parameters-of-a-lambda-expression"
        data-linktype="relative-path">lambda expressions</a>.</p>
    <div class="heading-wrapper" data-heading-level="h2">
        <h2 id="alias-any-type" class="heading-anchor">Alias any type</h2>
    </div>
    <p>You can use the <code>using</code> alias directive to alias any type, not just named types. That means you can create
        semantic aliases for tuple types, array types, pointer types, or other unsafe types.</p>
    <div class="code-container">
        <div class="code-title">C#</div>
        <pre><code class="hljs language-csharp">// Alias a tuple type
using Point = (int X, int Y);

// Use the alias
Point p = (10, 20);
Console.WriteLine($"X: {p.X}, Y: {p.Y}");

// Alias an array type
using IntArray = int[];

// Use the array alias
IntArray numbers = [1, 2, 3, 4, 5];
foreach (var n in numbers) 
{
    Console.Write($"{n} ");
}</code></pre>
    </div>
    <p>For more information, see the
        <a href="https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/proposals/csharp-12.0/using-alias-types" data-linktype="relative-path">feature
        specification</a>. For an example refactoring walkthrough, see <a
            href="https://devblogs.microsoft.com/dotnet/refactor-your-code-using-alias-any-type/"
            data-linktype="external">Refactor your code using alias any type on the .NET blog</a>.
    </p>
    <div class="heading-wrapper" data-heading-level="h2">
        <h2 id="inline-arrays" class="heading-anchor">Inline arrays</h2>
    </div>
    <p>
        Inline arrays are used by the runtime team and other library authors to improve performance in your apps. Inline
        arrays enable a developer to create an array of fixed size in a <code>struct</code> type. A struct with an inline
        buffer should provide performance characteristics similar to an unsafe fixed size buffer.
    </p>
    <div class="code-container">
        <div class="code-title">C#</div>
        <pre><code class="hljs language-csharp">[System.Runtime.CompilerServices.InlineArray(10)]
public struct Buffer
{
    private int _element0;
}</code></pre>
    </div>
    <p>You use them like any other array:</p>
    <div class="code-container">
        <div class="code-title">C#</div>
        <pre><code class="hljs language-csharp">var buffer = new Buffer();
for (int i = 0; i < 10; i++)
{
    buffer[i] = i;
}

foreach (var i in buffer)
{
    Console.WriteLine(i);
}</code></pre>
    </div>
    <p>The difference is that the compiler can take advantage of known information about an inline array. You likely consume
        inline arrays as you would any other array. For more information on how to declare inline arrays, see the language
        reference on <a href="https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/struct#inline-arrays"
            data-linktype="relative-path"><code>struct</code> types</a>.
    </p>
    <div class="heading-wrapper" data-heading-level="h2">
        <h2 id="experimental-attribute" class="heading-anchor">Experimental attribute</h2>
    </div>
    <p>Types, methods, or assemblies can be marked with the <a
        href="https://learn.microsoft.com/en-us/dotnet/api/system.diagnostics.codeanalysis.experimentalattribute" class="no-loc"
        data-linktype="absolute-path">System.Diagnostics.CodeAnalysis.ExperimentalAttribute</a> to indicate an
        experimental feature. The compiler issues a warning if you access a method or type annotated with the ExperimentalAttribute.</p>
    <div class="code-container">
        <div class="code-title">C#</div>
        <pre><code class="hljs language-csharp">using System.Diagnostics.CodeAnalysis;

// Mark a type as experimental
[Experimental("MYEXP0001", UrlFormat = "https://github.com/myorg/myrepo/issues/{0}")]
public class ExperimentalFeature 
{
    public void DoSomething() { }
}

// Using the experimental feature will generate a warning
var feature = new ExperimentalFeature();  // Warning: MYEXP0001
feature.DoSomething();                    // Warning: MYEXP0001</code></pre>
    </div>
    <p>All types included in an assembly marked with the
        <code>Experimental</code> attribute are experimental. You can read more in the article on <a
            href="https://learn.microsoft.com/en-us/dotnet/csharp//language-reference/attributes/general#experimental-attributes" data-linktype="relative-path">General
        attributes read by the compiler</a>, or the <a
            href="https://learn.microsoft.com/en-us/dotnet/csharp//language-reference/proposals/csharp-12.0/experimental-attribute" data-linktype="relative-path">feature
        specification</a>.
    </p>
    <div class="heading-wrapper" data-heading-level="h2">
        <h2 id="interceptors" class="heading-anchor">Interceptors</h2>
    </div>
    <div class="alert is-warning">
        <p class="alert-title"><span aria-hidden="true">⚠️</span> Warning</p>
        <p>Interceptors are an experimental feature, available in preview mode with C# 12. The feature may be subject to
            breaking changes or removal in a future release. Therefore, it is not recommended for production or released
            applications.
        </p>
        <p>
            In order to use interceptors, the user project must specify the property
            <code>&lt;InterceptorsPreviewNamespaces&gt;</code>. This is a list of namespaces which are allowed to contain
            interceptors.
        </p>
        <p>
            For example:
            <code>&lt;InterceptorsPreviewNamespaces&gt;$(InterceptorsPreviewNamespaces);Microsoft.AspNetCore.Http.Generated;MyLibrary.Generated&lt;/InterceptorsPreviewNamespaces&gt;</code>
        </p>
    </div>
    <p>An <em>interceptor</em> is a method that can declaratively substitute a call to an <em>interceptable</em> method with
        a call to itself at compile time.</p>
    <div class="code-container">
        <div class="code-title">C#</div>
        <pre><code class="hljs language-csharp">// Original method
public static class Logger
{
    public static void Log(string message) => Console.WriteLine(message);
}

// Interceptor method (in a source generator)
using System.Runtime.CompilerServices;

namespace MyLibrary.Generated
{
    public static class LoggingInterceptor
    {
        [InterceptsLocation("Program.cs", line: 10, character: 12)]
        public static void InterceptLog(string message)
        {
            Console.WriteLine($"[{DateTime.Now}] {message}");
        }
    }
}</code></pre>
    </div>
    <p>You use an <em>interceptor</em> as part of a source generator to modify, rather than add code to an existing source
        compilation. The source generator substitutes calls to an interceptable method with a call to the
        <em>interceptor</em> method.
    </p>
    <p>If you're interested in experimenting with interceptors, you can learn more by reading the <a
        href="https://github.com/dotnet/roslyn/blob/main/docs/features/interceptors.md" data-linktype="external">feature
        specification</a>.
    </p>
    <div class="heading-wrapper" data-heading-level="h2">
        <h2 id="see-also" class="heading-anchor">See also</h2>
    </div>
    <ul>
        <li><a href="https://learn.microsoft.com/en-us/dotnet/core/whats-new/dotnet-8/overview" data-linktype="relative-path">What's new in .NET 8</a></li>
    </ul>
    
    <!-- Add highlight.js script at the end of the body -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.7.0/highlight.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.7.0/languages/csharp.min.js"></script>
    <script>
        // Initialize highlight.js
        document.addEventListener('DOMContentLoaded', (event) => {
            document.querySelectorAll('pre code').forEach((block) => {
                hljs.highlightBlock(block);
            });
        });
    </script>
</body>
</html>
`;
}
// This method is called when your extension is deactivated
function deactivate() { }
//# sourceMappingURL=extension.js.map