function Link(link)
  if link.target == "forum-evidence.md" and link.attributes.download then
    local file = assert(io.open(pandoc.path.join({pandoc.path.directory(PANDOC_SCRIPT_FILE), link.target}), "rb"))
    local content = file:read("*a")
    file:close()
    link.target = "data:text/markdown;charset=utf-8," .. content:gsub(".", function(byte)
      return string.format("%%%02X", byte:byte())
    end)
    return link
  end
end
