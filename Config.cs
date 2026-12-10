using System;
using System.Collections.Generic;
using System.Linq;

namespace menuthefront2026;

public static class BuildInfo
{
    public const string Version = "5kee-b33c77";
    private static readonly string[] TOPICS = { "core", "utils", "misc" };

public static IReadOnlyList<string> Head()
        => TOPICS.Take(2).ToArray();
}
// p25a-7ef7
