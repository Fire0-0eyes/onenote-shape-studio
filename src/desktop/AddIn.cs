using System;
using System.Runtime.InteropServices;
using Extensibility;
using Office = Microsoft.Office.Core;

namespace OneNoteShapeStudio
{
    [ComVisible(true)]
    [Guid("A71B9E24-6F43-4C9B-9D21-5F7C8A2E1041")]
    [ProgId("OneNoteShapeStudio.AddIn")]
    [ClassInterface(ClassInterfaceType.None)]
    public sealed class AddIn : IDTExtensibility2, Office.IRibbonExtensibility
    {
        public void OnConnection(
            object Application,
            ext_ConnectMode ConnectMode,
            object AddInInst,
            ref Array custom)
        {
        }

        public void OnDisconnection(
            ext_DisconnectMode RemoveMode,
            ref Array custom)
        {
        }

        public void OnAddInsUpdate(ref Array custom)
        {
        }

        public void OnStartupComplete(ref Array custom)
        {
        }

        public void OnBeginShutdown(ref Array custom)
        {
        }

        public string GetCustomUI(string RibbonID)
        {
            return
                "<customUI xmlns=\"http://schemas.microsoft.com/office/2009/07/customui\">" +
                "<ribbon><tabs>" +
                "<tab id=\"tabShapeStudio\" label=\"Shape Studio\">" +
                "<group id=\"groupShapeStudio\" label=\"OneNote Shape Studio\">" +
                "<button id=\"buttonShapeStudioTest\" " +
                "label=\"Shape Studio (test)\" size=\"large\" enabled=\"false\"/>" +
                "</group></tab></tabs></ribbon></customUI>";
        }
    }
}
