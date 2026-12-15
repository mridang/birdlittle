/**
 * @file Value types that split release identifiers and repository full names.
 */
export class Release {
  public readonly deploymentId: number;

  constructor(releaseTxt: string) {
    this.deploymentId = Number(releaseTxt.split('/', 1)[0]);
  }
}

export default class Repository {
  public readonly owner: string;
  public readonly repoName: string;

  constructor(fullName: string) {
    this.owner = fullName.split('/', 1)[0];
    this.repoName = fullName.split('/', 2)[1];
  }
}
